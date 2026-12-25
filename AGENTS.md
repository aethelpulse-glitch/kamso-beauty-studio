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

- Business details, WhatsApp messages, navigation, services, academy programmes, products and gallery items live in `src/content/site.ts`; pages read from it. Why: one place to correct a fact, and contact details stay consistent everywhere.
- Pages refer to photographs only by key from `src/content/photos.ts` through `<Photo name>`; never hard-code an image URL in a page. Why: the salon's own photos can replace stock ones in one file.
- Photographs are plain files in `public/images/photos/` in two WebP sizes (`<key>.webp` at 1280px wide and `<key>-sm.webp` at 640px), referenced as `/images/photos/...`; never Lovable asset pointers. Why: the site must show its photos on any host (Vercel, Netlify), and `<Photo>` builds its `srcset` from that pair.
- Dripping glass panels come from `src/components/site/LiquidGlass.tsx`; reuse it instead of new clip-path shapes. Why: one measured path keeps the drips consistent and responsive.
- The contact form's rules live in `src/lib/contact.ts` and are used by both the form and the server function. Why: the browser and server can never disagree on what is valid.
