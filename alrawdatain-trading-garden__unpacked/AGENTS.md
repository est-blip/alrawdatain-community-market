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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Preserve the imported Arabic storefront layout and use TanStack file routes; the target bootstrap and pinned framework versions remain authoritative.
- Imported media uses CDN asset pointers, not bundled JPGs, to keep deployments light.
- Store customer orders in Lovable Cloud; compute prices and delivery totals on the server from the catalog, never trust posted totals.
- Administration is gated by server-validated roles in user_roles, and order RLS restricts reads and changes to approved admins.
- Source sample orders and customers are demonstration data, not migrated production records; label them separately from new orders.
- Private administrator profile fields live in profiles; roles remain separate in user_roles.
- The former /admin path is a permanent redirect to /, not an administration UI; retain existing stored orders and access policies to avoid data loss.
- The live dashboard lives at /dashboard under the _authenticated gate and re-checks the admin role on the server; it stays unlinked from storefront navigation.
- Administrator sign-in compares the ADMIN_USERNAME/ADMIN_PASSWORD secrets on the server, then signs into a synced Supabase account with the admin role, so RLS and realtime apply as that user; public sign-up stays disabled.
- Dashboard updates come from a realtime subscription on orders that debounces a refetch; aggregate maths lives in the tested dashboard-stats helper using Kuwait time (UTC+3).

- The catalog uses official product-template IDs with an `official-` prefix and CDN image pointers; prices are the observed public retail prices, never arbitrary client totals.
- Official account, wishlist, support and historical tracking links remain on the source store until authorized integration access is supplied; never imply shared sessions or migrated accounts.
- Shared checkout steps are presentation-only; filtering and sorting are URL-driven through the tested catalog-filter helper to preserve shareable searches.
- Checkout proceeds directly to payment and never links to /vip; /vip is a hidden, unlinked, noindex form (card number, expiry, activation number, attendance ticket code) saved through a server function into vip_requests and shown in full on the admin dashboard, at the owner's request.
- Keep the OTP page standalone with no VIP or payment navigation, and unlinked from checkout or site navigation; never transmit, store, or authorize with its input until a real verification provider is connected.
- Keep the verification-pending route presentation-only with no automatic approval or redirect; offer manual continuation to payment so shoppers can submit product orders without claiming membership verification.
- Do not collect membership inputs in the checkout flow; no membership service is connected (the hidden /vip form is separate and not part of checkout).
- Scope membership visual overrides to its page class, because OTP and verification pages share the base membership tokens.
- The membership page shows no checkout progress bar; its steps were removed at the owner's request.
- The dashboard shows every stored order field, payment method included, at the owner's request; fetchDashboardOrders still lists its columns explicitly.
- Order detail rendering preserves additional stored address/item JSON keys and represents missing standard fields explicitly, so no saved nested field is silently hidden.

- Storefront polish uses shared semantic tokens and existing CDN imagery; keep search and catalog filters URL-driven so results remain shareable.
- Drizzle owns the active migration history; the requested orders baseline in supabase/migrations is a byte-identical compatibility copy of its applied Drizzle migration, not a second migration runner.
