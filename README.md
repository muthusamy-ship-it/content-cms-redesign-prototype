# Content CMS redesign: final clickable prototype

**Final prototype (frozen 01/12/2026):** https://muthusamy-ship-it.github.io/content-cms-redesign-prototype/
**Screen list:** https://muthusamy-ship-it.github.io/content-cms-redesign-prototype/#/map
**Frozen source:** git tag `final-2026-12-01` in https://github.com/muthusamy-ship-it/content-cms-redesign-prototype

This is the design reference for the phase 6 build. Made-up clients and data only; nothing talks to the real app, and changes made while clicking reset on reload.

## How to use it
- Bottom right: **Team (admin)** or **Client**, light or dark, and **Screens** (every screen, grouped).
- Inside a client, **View as client** shows the client's view with a banner and Exit.
- Narrow the window below 768 px for the phone layout.
- Old addresses from today's app (for example `#/admin/setup/northwind/publishing`) redirect to their new homes.

## What it covers
- **All clients:** Inbox, Clients, Team checks, Client review, Open versions, Refresh clock; Manage: Content types, Writer keys, Reports, Audit log, Trash.
- **One client:** Overview; All content plus the four lists with multi-select Type, Version, Priority, Funnel and Stage filters and sort (in the URL); Register keyword; Team checks; Client review; Authors and categories; Connections (CMS destination with the Webflow, WordPress and Sanity drawers, fields unchanged from today; Content types and fields; Sanity field set setup; Search Console; LinkedIn and Medium; Read API keys); Settings (General, People, Brand, Release gate, Refresh policy, Client visibility, Standing checks, Comments and email, IDs).
- **One item:** Across all versions (Overview with Summary, Version history, Activity, Compare versions; Research bank; Questions; Search results; Performance; Feedback and lessons) and This version (Brief, Outline, Drafts and reviews, Fact check, Final article with Full preview, Assets, Team checks), Edit for all four types, Comments.
- **Publish and push:** Push is locked until the version is published; articles and service pages open the push review page (field checks, live preview, Draft or Published, pushing, result); LinkedIn Pulse and Medium open their posting drawers. Open preview opens the hosted page per type in a new tab.
- **Client view:** Your content, Waiting on you with Approve and Request changes, released items only, Members, Docs, API keys; team pages are blocked.
- Every drawer and confirm dialog behind every button, light and dark, phone width.

## Run locally
`python3 -m http.server --directory prototype` then open http://localhost:8000.
