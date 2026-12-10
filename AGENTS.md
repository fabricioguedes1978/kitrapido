<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep USB QR reading as an opt-in mode in the Central, with automatic recognition and refocus after delivery; this avoids competing with camera scanning and manual search.
- Decode complete QR credentials in a browser-safe pure module; tolerate keyboard punctuation changes only for USB input and validate the event roster before opening an athlete.
- Store athlete correction requests separately from deliveries; keep one open request per athlete/event and append timestamped operator observations atomically, then resolve allowlisted personal-data, bib and shirt corrections through event-authorized database functions, preserving existing kit, stock and delivery records.
- Share live event-scoped bib availability checks between athlete editing and correction resolution, and retain the event/bib unique database index; this prevents stale UI checks or simultaneous operators from assigning the same number.
- Cascade correction requests when their event or athlete is deliberately deleted; this keeps existing deletion flows working without changing audit-log retention or delete permissions.
- Enforce correction submission deadlines in both RLS and a shared deadline-aware UI hook; retain the administrator override and all original ownership checks.
- Keep imported missing athlete fields nullable and render a shared noninteractive pending indicator; validate completeness on manual creation and personal-data editing without blocking delivery status updates.
- Derive audit labels and descriptions in a browser-safe presentation helper from existing logs; preserve original history and only name allowlisted changed fields to avoid exposing secrets.
- Resolve missing or login-based audit operator names through RLS-accessible profiles, retaining human historical names and user IDs; this improves identification without rewriting history or inventing operators.
- Fetch the Central's delivery records with the shared pagination helper and a deterministic timestamp/id order; counts and delivery details must not be truncated by the per-request row limit.
- Sort athlete exports in a browser-safe pure helper using Portuguese name collation or natural numeric collation without stripping bib punctuation; this preserves team identifiers and keeps ordering testable without mutating the roster.
