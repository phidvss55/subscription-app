# Vision Agent Service

This folder contains the Python voice-only AI teacher service for the Expo app.

## What it does

- Uses Stream Edge for transport via `getstream.Edge()`
- Uses OpenAI Realtime for speech-to-speech responses
- Loads `STREAM_API_KEY` and `STREAM_API_SECRET` from the repo root `.env`
- Loads `OPENAI_API_KEY` and optional agent overrides from `vision-agent/.env`
- Starts with the built-in Vision Agents HTTP server so the next app step can create and close agent sessions over HTTP

## Verified lifecycle shape

Before scaffolding this service, the app-side Stream lifecycle was checked against the installed SDK in this repo:

- User call setup uses `call.get()`, `callManager.start(...)`, `call.join()`, and `call.leave()`
- The installed RN SDK also exposes `call.goLive()` for future agent publishing flows

For the Vision Agents service, the official docs confirm this server shape:

- `create_agent(**kwargs) -> Agent`
- `join_call(agent, call_type, call_id, **kwargs) -> None`
- `call = await agent.create_call(call_type, call_id)`
- `async with agent.join(call): ...`
- `await agent.finish()`

## Setup

1. Copy `vision-agent/.env.example` to `vision-agent/.env`
2. Add `OPENAI_API_KEY`
3. Make sure the repo root `.env` already has:

```bash
STREAM_API_KEY=...
STREAM_API_SECRET=...
```

## Commands

Once Python dependencies are installed:

```bash
uv run smoke_check.py
uv run main.py run
uv run main.py serve --host 0.0.0.0 --port 8000
```

If `uv` is not installed, use the local virtualenv directly:

```bash
vision-agent/.venv/bin/python vision-agent/smoke_check.py
vision-agent/.venv/bin/python vision-agent/main.py run
vision-agent/.venv/bin/python vision-agent/main.py serve --host 0.0.0.0 --port 8000
```

If you still need to create the virtualenv first:

```bash
python3 -m venv vision-agent/.venv
vision-agent/.venv/bin/python -m pip install -e vision-agent
```

The built-in server exposes:

- `GET /health`
- `GET /ready`
- `POST /calls/{call_id}/sessions`
- `DELETE /calls/{call_id}/sessions/{session_id}`

## Notes

- The teacher always speaks English and teaches the target language through English.
- This prompt only scaffolds the service. The next integration step can pass lesson-specific context and manage start/stop from Expo API routes.
