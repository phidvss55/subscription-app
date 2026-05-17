<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the Muolingo AI language learning Expo app. The `posthog-react-native` SDK, `PostHogProvider`, and screen tracking were already in place. The wizard verified and updated the environment variables, then supplemented the existing event coverage with two new events (`oauth_sign_in_completed`, `language_searched`) and added `$exception` error tracking to the auth flow catch blocks. User identification via `posthog.identify()` was already correctly wired to Clerk sign-up and sign-in completions.

| Event | Description | File |
|---|---|---|
| `onboarding_get_started_tapped` | User taps 'Get Started' on the onboarding screen — top of sign-up conversion funnel | `app/onboarding.tsx` |
| `sign_up_submitted` | User submits the sign-up form with email and password | `components/auth/auth-screen.tsx` |
| `sign_up_completed` | User successfully verifies email and completes sign-up | `components/auth/auth-screen.tsx` |
| `sign_in_submitted` | User submits the sign-in form with email | `components/auth/auth-screen.tsx` |
| `sign_in_completed` | User successfully verifies email code and completes sign-in | `components/auth/auth-screen.tsx` |
| `oauth_sign_in_started` | User taps a social OAuth button (Google, Facebook, Apple) to begin authentication | `components/auth/auth-screen.tsx` |
| `oauth_sign_in_completed` | User successfully completes OAuth social sign-in and a session is created | `components/auth/auth-screen.tsx` |
| `language_confirmed` | User confirms their selected language and proceeds to the home screen | `app/language.tsx` |
| `language_searched` | User types a query in the language search input (debounced, 600ms) | `app/language.tsx` |
| `lesson_continue_tapped` | User taps 'Continue' on the home screen hero card to resume their current lesson | `app/(tabs)/index.tsx` |
| `ai_video_call_tapped` | User taps the 'Next Up — AI Video Call' card to start an AI teacher session | `app/(tabs)/index.tsx` |
| `today_plan_viewed` | User views today's learning plan — top of daily learning conversion funnel | `app/(tabs)/index.tsx` |
| `storage_cleared` | User triggers the 'Clear async storage' action, resetting language selection | `app/(tabs)/index.tsx` |
| `$exception` | Auth error tracking — captured in sign-up/sign-in and OAuth catch blocks | `components/auth/auth-screen.tsx` |

## Next steps

We've built a dashboard and five insights to keep an eye on user behavior based on the instrumented events:

- [Analytics basics dashboard](/dashboard/1595298)
- [Sign-up conversion funnel](/insights/fLWB2kjF) — Onboarding CTA → form submit → email verified
- [Sign-in conversion funnel](/insights/oK66jqQQ) — Form submit → email code verified
- [Daily new sign-ups & sign-ins](/insights/ZQBlkM9F) — Trend of auth completions over time
- [Language selections](/insights/hjG7omwd) — Which languages users pick, broken down by name
- [AI learning engagement](/insights/LzxtgQwA) — Daily active users on lesson continue & AI video call

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-expo/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
