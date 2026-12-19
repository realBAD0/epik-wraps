<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Business facts (contact details, services, prices, photo list) live in `src/lib/site.ts`, `src/lib/services.ts`, `src/lib/photos.ts` and `src/lib/reasons.ts`; pages read from them. Why: one place to fill in what the owner supplies.
- Photos are CDN assets in `src/assets/photos` as `<id>.webp` plus `<id>-small.webp`; grids and sliders use small, the lightbox uses full. Why: fast loading.
- Missing owner content renders through `Placeholder` (`src/components/site/Bits.tsx`), never invented copy.
- The contact form saves to `contact_submissions` through `src/lib/contact.functions.ts`, then calls `notifyOwner`.
