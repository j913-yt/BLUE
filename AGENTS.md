# Project Agent Instructions

## Language

Default to Chinese in user-facing replies unless the user explicitly requests another language.

## Project Shape

This repository is a monorepo:

```text
apps/
  web-admin/   React + Vite Web admin console
  weapp/       Taro React WeChat Mini Program customer app
packages/
  shared/      Shared types, mock data, and pure business state logic
```

Keep the Web admin and Mini Program as separate apps. Do not try to make the Web admin run inside WeChat Mini Program.

## Recommended Stack

- `apps/web-admin`: React + TypeScript + Vite + Ant Design.
- `apps/weapp`: Taro React + TypeScript + SCSS.
- `packages/shared`: framework-agnostic TypeScript only.
- Future backend recommendation: NestJS + TypeScript + Prisma + PostgreSQL/MySQL.
- Future payment integration: WeChat Pay API v3, implemented on the backend.

## Directory Responsibilities

- `packages/shared` owns business types, enums, mock data, and pure state transition functions.
- `apps/weapp` owns Mini Program pages and Taro-specific UI/API calls.
- `apps/web-admin` owns admin UI, activity configuration, customer/order management, and review operations.
- Do not import Web-only libraries into `apps/weapp`.
- Do not import Taro-specific APIs into `packages/shared`.

## WeChat Mini Program Rules

In `apps/weapp`:

- Use `@tarojs/components` such as `View`, `Text`, `Button`, `Image`, and `ScrollView`.
- Use `@tarojs/taro` for routing, storage, lifecycle, and payment calls.
- Do not use React Router, Ant Design Web, DOM APIs, `window`, `document`, or `localStorage`.
- Do not copy browser-only CSS assumptions into Mini Program styles.
- Prefer SCSS/CSS that is valid in Mini Program.
- Keep the UI mobile-first and aligned with the current brand style: warm beige background, orange primary CTA, dark emphasis panels, rounded cards, and clear status labels.

## WeChat Pay Rules

WeChat Pay must be implemented through a backend. The Mini Program must never directly call WeChat Pay merchant APIs.

Expected production payment flow:

1. Mini Program requests the backend to create an order.
2. Backend creates a WeChat Pay JSAPI transaction and obtains `prepay_id`.
3. Backend signs and returns the payment parameters to the Mini Program.
4. Mini Program calls `Taro.requestPayment`.
5. Backend verifies WeChat Pay notifications and updates the order.
6. Backend may also query WeChat Pay order status when needed.
7. Business state changes only after backend-confirmed payment success, not merely from the frontend payment callback.

Payment constraints:

- Merchant private keys, API v3 keys, certificates, app secrets, and merchant credentials must only exist on the backend or in secret management.
- Never commit secrets or put payment credentials in frontend code.
- Store money in integer cents/fen. Do not use floating-point money.
- `outTradeNo` must be globally unique.
- Payment notifications must be idempotent.
- Duplicate notifications must not duplicate benefits, courses, or state transitions.
- Mock payment and real payment must be explicitly separated by configuration. Do not silently fall back from real payment to mock payment.

## Group Purchase State Model

Prefer a shared status model in `packages/shared`:

```ts
export type TeamStatus =
  | 'forming'
  | 'pending_payment'
  | 'pending_review'
  | 'approved'
  | 'rejected';
```

Required state meaning:

- `forming`: team member count has not reached the target.
- `pending_payment`: target count reached, but at least one member has not paid.
- `pending_review`: target count reached and all members paid; waiting for admin review.
- `approved`: admin approved; group purchase is successful.
- `rejected`: admin rejected; show the rejection reason.

State transition logic must be pure functions in `packages/shared`.

Do not duplicate independent state rules in `apps/weapp` and `apps/web-admin`. Both apps should consume the shared model.

## Admin Review Rules

- Admin review stays in `apps/web-admin`.
- Review records must include reviewer, reviewed time, decision, and rejection reason when rejected.
- The user app must show `pending_review` after all members have paid, before admin approval.
- Do not display final success before admin approval.

## Mock Data Rules

- Mock data is allowed during prototyping.
- Mock payment and mock review must be explicit in names and UI copy.
- Do not create fake success paths that silently bypass the real business flow.
- Do not swallow invalid mock state. Throw or surface explicit errors so the root issue can be fixed.

## Engineering Rules

- TypeScript only for app and shared logic.
- Do not use `any`.
- Keep functions under 50 lines excluding blanks.
- Keep files under 300 lines; split by responsibility when exceeded.
- Keep nesting depth at 3 or less; use guard clauses and helper functions.
- Do not mutate function parameters or shared global state.
- Prefer readonly types and immutable updates.
- Do not hardcode secrets, credentials, merchant IDs, or API keys.
- Validate external input at boundaries.
- Use dependency injection for business logic that depends on concrete services.
- Do not add silent fallbacks, compatibility patches, or defensive degradation just to make something run.
- Let errors surface clearly through thrown errors, logs, failing tests, or visible UI states.

## Validation Commands

Use the workspace scripts when available:

```bash
npm run build:admin
npm run dev:weapp
```

For touched packages or apps, also run the relevant TypeScript, lint, or Taro build commands defined in that package's `package.json`.

If a command cannot be run, state the exact reason.
