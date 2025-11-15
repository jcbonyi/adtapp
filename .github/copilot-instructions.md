## Repo snapshot

- Framework: React Native / Expo-style routing (uses `expo-router` Tabs).
- UI: React Native components under `app/(tabs)/` (Home `index.tsx`, `policies.tsx`, `claims.tsx`, `profile.tsx`).
- Theme/constants: `constant/colors.ts` defines a light theme used across components.
- Mocks & types: `mocks/insurance-data.ts` and `types/insurance.ts` provide canonical shapes and example data for Policies, Claims, and UserProfile.

## What an AI agent should know (high value, actionable)

- The app is a small insurance dashboard using local mock data (no network or backend code present). Changes to UI should prefer editing components in `app/(tabs)/` and updating `mocks/insurance-data.ts` to simulate data flows.
- Types live in `types/insurance.ts`. Keep these types in sync with mock objects. Example: `Policy` and `Claim` have explicit fields such as `policyNumber`, `status`, `coverAmount`, `documents`.
- Status/value enums are represented as unions in `types/insurance.ts` (e.g. `PolicyStatus`, `ClaimStatus`, `PolicyType`). Use these unions when adding or validating status checks.
- Color tokens are defined in `constant/colors.ts`. UI uses strings like `Colors.light.primary` and sometimes concatenates `"15"` to add alpha/transparency. Follow this pattern for new color usages.

## Common edits & examples

- Add a new mock policy: edit `mocks/insurance-data.ts` and follow the existing objects. Ensure `status` uses `PolicyStatus` union (`"active" | "pending" | "expired" | "cancelled"`) and dates are ISO strings.
- Add a new screen/tab: add a file to `app/(tabs)/`, then register it in `app/(tabs)/_layout.tsx` as a `<Tabs.Screen name="yourScreen" />` with an icon from `lucide-react-native`.
- Reading mocked lists: home screen calls `mockPolicies.filter(p => p.status === "active")` and reduces cover amounts. Maintain this shape when adding properties.

## Project-specific conventions and patterns

- Routing: The project uses `expo-router` Tabs defined in `app/(tabs)/_layout.tsx`. Tab names correspond to filenames in the same folder (e.g., `policies.tsx` -> route `policies`).
- Local data-first: The app uses local `mock*` exports (no remote APIs). When introducing data fetching, keep it toggleable and provide a mock fallback so the app still runs offline.
- UI tokens: use `Colors.light.*` for styling. Where opacity is needed, existing code appends `"15"` (hex alpha) to color tokens — keep the same pattern.
- Icons: `lucide-react-native` is the icon source; use consistent icon sizing (20–24) and color pulled from `Colors.light.*`.
- Date handling: UI renders ISO date strings with `new Date(...).toLocaleDateString()`. New date fields should be compatible with `Date` parsing.

## Files to inspect when making changes

- `app/(tabs)/index.tsx` — primary dashboard and examples of PolicyCard/Policy list rendering.
- `app/(tabs)/claims.tsx` — claim list, status-to-icon mapping, and filtering examples.
- `app/(tabs)/_layout.tsx` — routing and tab configuration.
- `mocks/insurance-data.ts` — sample data and canonical object shapes.
- `types/insurance.ts` — authoritative type definitions. Keep this file updated when adding new fields.
- `constant/colors.ts` — color tokens and conventions (alpha via `"15"`).

## Editing rules for AI agents

1. Preserve type safety: update `types/insurance.ts` before or alongside mock or component changes that add/rename fields.
2. Keep mocks consistent: new mock objects must conform to the interfaces in `types/insurance.ts`.
3. Use existing style patterns: prefer inline styles via `StyleSheet.create` as seen in components; match naming and spacing conventions.
4. When adding new routes, update `_layout.tsx` only to register tabs; keep header and tabBar options consistent with the rest of the file.
5. Avoid adding runtime network calls without a matching mock fallback and clear feature flag.

## Quick examples

- Filter active policies (existing pattern):

  const activePolicies = mockPolicies.filter(p => p.status === "active");

- Format currency (existing helper pattern):

  const formatCurrency = (amount: number) => `KES ${amount.toLocaleString()}`;

## Unknowns / assumptions (callouts for maintainers)

- No package.json, Expo, or build scripts were found in the repository snapshot. I assume this is part of a larger monorepo or the metadata is stored elsewhere. If you expect build/test commands, add a top-level `package.json` or provide the commands.
- No automated tests or CI config were found. If CI is required, include example scripts and test harnesses in the repo.

If any of the assumptions above are incorrect or you have additional repo metadata (package.json, Expo config, or CI), share them and I will merge build/test steps and CI instructions into this file.

---
Please review this draft and tell me if you'd like more detail (build commands, CI, or examples for adding network integration). I'll iterate with your feedback.
