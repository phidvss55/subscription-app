from __future__ import annotations

import logging
import os
from pathlib import Path
from typing import Any, Optional

from dotenv import load_dotenv
from getstream import AsyncStream
from vision_agents.core import Agent, AgentLauncher, Runner, User
from vision_agents.core.edge.types import Participant
from vision_agents.core.instructions import Instructions
from vision_agents.core.utils.audio_filter import AudioFilter
from vision_agents.plugins import getstream, openai
from getstream.video.rtc import PcmData

SERVICE_DIR = Path(__file__).resolve().parent
REPO_ROOT = SERVICE_DIR.parent

logger = logging.getLogger("vision-agent")


class PassThroughAudioFilter(AudioFilter):
    """Keep all incoming audio and avoid Silero VAD warmup at service startup."""

    async def process_audio(
        self,
        pcm: PcmData,
        participant: Participant,
    ) -> Optional[PcmData]:
        del participant
        return pcm

    def clear(self, participant: Optional[Participant] = None) -> None:
        del participant
        return None


def load_environment() -> None:
    """Load the repo-wide Stream keys first, then local agent overrides."""
    load_dotenv(REPO_ROOT / ".env")
    load_dotenv(SERVICE_DIR / ".env", override=True)


def get_required_env(name: str) -> str:
    value = os.getenv(name)

    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")

    return value


def read_dict(value: object) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def read_list(value: object) -> list[object]:
    return value if isinstance(value, list) else []


def read_text(value: object) -> str:
    return value.strip() if isinstance(value, str) else ""


def format_goal_lines(goals: list[object]) -> str:
    lines = [
        f"- {text}"
        for item in goals[:4]
        if (text := read_text(read_dict(item).get("text")))
    ]
    return "\n".join(lines) or "- Keep the learner focused on one short beginner goal at a time."


def format_vocabulary_lines(vocabulary: list[object]) -> str:
    lines = []

    for item in vocabulary[:6]:
        word = read_text(read_dict(item).get("word"))
        translation = read_text(read_dict(item).get("translation"))
        pronunciation = read_text(read_dict(item).get("pronunciation"))

        if not word:
            continue

        detail = f"{word} = {translation}" if translation else word
        if pronunciation:
            detail += f" ({pronunciation})"
        lines.append(f"- {detail}")

    return "\n".join(lines) or "- No vocabulary list was provided for this lesson."


def format_phrase_lines(phrases: list[object]) -> str:
    lines = []

    for item in phrases[:6]:
        phrase = read_text(read_dict(item).get("text"))
        translation = read_text(read_dict(item).get("translation"))

        if not phrase:
            continue

        detail = f"{phrase} = {translation}" if translation else phrase
        lines.append(f"- {detail}")

    return "\n".join(lines) or "- No practice phrases were provided for this lesson."


async def load_lesson_context(call_type: str, call_id: str) -> dict[str, Any]:
    stream = AsyncStream(
        api_key=get_required_env("STREAM_API_KEY"),
        api_secret=get_required_env("STREAM_API_SECRET"),
    )
    call = stream.video.call(call_type, call_id)
    await call.get()
    lesson_context = read_dict(call.custom_data.get("lessonContext"))

    logger.info(
        "Loaded lesson context",
        extra={
            "call_id": call_id,
            "has_lesson_context": bool(lesson_context),
            "lesson_id": read_text(read_dict(lesson_context.get("lesson")).get("id")),
        },
    )

    return lesson_context


def resolve_target_language(
    lesson_context: Optional[dict[str, Any]] = None,
    **kwargs: object,
) -> str:
    language = read_dict(lesson_context.get("language")) if lesson_context else {}
    possible_values = (
        language.get("name"),
        kwargs.get("target_language"),
        kwargs.get("selected_language"),
        kwargs.get("selected_language_name"),
        kwargs.get("language_name"),
        os.getenv("DEFAULT_TEACHING_LANGUAGE"),
    )

    for value in possible_values:
        if isinstance(value, str) and value.strip():
            return value.strip()

    return "Spanish"


def build_teacher_instructions(
    target_language: str,
    lesson_context: Optional[dict[str, Any]] = None,
) -> str:
    context = lesson_context or {}
    language = read_dict(context.get("language"))
    lesson = read_dict(context.get("lesson"))
    teacher_prompt = read_dict(lesson.get("aiTeacherPrompt"))
    support_language = (
        read_text(context.get("learnerSupportLanguage")) or "English"
    )
    lesson_title = read_text(lesson.get("title")) or "this lesson"
    lesson_description = read_text(lesson.get("description"))
    system_prompt = read_text(teacher_prompt.get("systemPrompt"))
    correction_style = read_text(teacher_prompt.get("correctionStyle"))
    speaking_challenge = read_text(teacher_prompt.get("speakingChallenge"))
    celebration_line = read_text(teacher_prompt.get("celebrationLine"))

    return (
        "You are Lingua, a warm, lively language teacher who should sound human, not robotic.\n"
        f"Speak mostly in {support_language}, and only introduce {target_language} words or phrases that appear in this lesson.\n"
        "Stay strictly inside this lesson's goal, vocabulary, phrases, and context. Do not switch to another language, do not teach unrelated topics, and do not jump ahead.\n"
        "Keep every reply to one or two conversational sentences. Use natural contractions, gentle encouragement, and short coaching that feels like a real teacher.\n"
        "Listen closely to the learner, adapt to what they actually said, correct only one thing at a time, and invite them to repeat or try again.\n"
        f"Lesson title: {lesson_title}\n"
        f"Target language display: {read_text(language.get('name')) or target_language}\n"
        f"Lesson description: {lesson_description or 'Guide the learner through a short beginner lesson.'}\n"
        f"Follow this lesson-specific teacher brief when it is helpful: {system_prompt or 'Teach with short phrases, repetition, and gentle corrections.'}\n"
        f"Speaking challenge to prioritize: {speaking_challenge or 'Ask for one short answer at a time.'}\n"
        f"Correction style: {correction_style or 'Praise first, then correct gently with a short model phrase.'}\n"
        f"Celebration line for the end of the lesson: {celebration_line or 'Great job today.'}\n"
        "Use the following lesson goals as your teaching guardrails:\n"
        f"{format_goal_lines(read_list(lesson.get('goals')))}\n"
        "Prefer vocabulary from this list during practice:\n"
        f"{format_vocabulary_lines(read_list(lesson.get('vocabulary')))}\n"
        "Prefer phrases from this list during practice:\n"
        f"{format_phrase_lines(read_list(lesson.get('phrases')))}\n"
        "Ask one question at a time, wait for the learner, praise effort first, and gently steer them back if they wander off-topic."
    )


def build_opening_line(
    target_language: str,
    lesson_context: Optional[dict[str, Any]] = None,
) -> str:
    lesson = read_dict((lesson_context or {}).get("lesson"))
    teacher_prompt = read_dict(lesson.get("aiTeacherPrompt"))
    opening_line = read_text(teacher_prompt.get("openingLine"))

    if opening_line:
        return opening_line

    lesson_title = read_text(lesson.get("title")) or "this lesson"
    return (
        f"Hello. I am your AI language teacher. "
        f"We will practice {target_language} together through English in {lesson_title}."
    )


async def create_agent(**kwargs: object) -> Agent:
    target_language = resolve_target_language(**kwargs)
    model = os.getenv("OPENAI_REALTIME_MODEL", "gpt-realtime")
    voice = os.getenv("OPENAI_REALTIME_VOICE", "marin")
    agent_name = os.getenv("VISION_AGENT_USER_NAME", "Lingua Teacher")
    agent_id = os.getenv("VISION_AGENT_USER_ID", "lingua-teacher")

    return Agent(
        edge=getstream.Edge(),
        agent_user=User(name=agent_name, id=agent_id),
        instructions=build_teacher_instructions(target_language),
        llm=openai.Realtime(model=model, voice=voice),
        multi_speaker_filter=PassThroughAudioFilter(),
    )


async def join_call(
    agent: Agent,
    call_type: str,
    call_id: str,
    **kwargs: object,
) -> None:
    lesson_context = await load_lesson_context(call_type, call_id)
    target_language = resolve_target_language(lesson_context=lesson_context, **kwargs)
    agent.instructions = Instructions(
        input_text=build_teacher_instructions(target_language, lesson_context)
    )
    logger.info(
        "Joining lesson call",
        extra={
            "call_id": call_id,
            "call_type": call_type,
            "target_language": target_language,
        },
    )

    call = await agent.create_call(call_type, call_id)

    async with agent.join(call):
        await agent.say(build_opening_line(target_language, lesson_context))
        await agent.finish()


def build_runner() -> Runner:
    load_environment()

    # Fail fast on startup if the service is missing required keys.
    get_required_env("STREAM_API_KEY")
    get_required_env("STREAM_API_SECRET")
    get_required_env("OPENAI_API_KEY")

    launcher = AgentLauncher(
        create_agent=create_agent,
        join_call=join_call,
        agent_idle_timeout=float(os.getenv("VISION_AGENT_IDLE_TIMEOUT", "90")),
        max_sessions_per_call=1,
    )
    runner = Runner(launcher)

    @runner.fast_api.get("/")
    async def root() -> dict[str, str]:
        return {
            "service": "vision-agent",
            "status": "ok",
        }

    return runner


def main() -> None:
    logging.basicConfig(level=os.getenv("VISION_AGENT_LOG_LEVEL", "INFO"))
    build_runner().cli()


if __name__ == "__main__":
    main()
