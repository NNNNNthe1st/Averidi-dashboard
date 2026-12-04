# Dashboard integration without combined logins

## Scope

This integration keeps the sales website application and its configuration unchanged. The Dashboard remains an independently deployed application with its own database, storage, user records, sessions, workspaces, and authorization checks. Users sign in to the Dashboard separately; no sales-site cookie, password, session secret, database, or storage is shared.

## Path routing

The Dashboard already uses Next.js `basePath: "/dashboard/app"`. The ingress layer must route both `/dashboard/app` and `/dashboard/app/*` to the Dashboard process without stripping that prefix.

`infrastructure/security/dashboard-path-route.caddy.snippet` provides a Caddy snippet for importing inside the existing HTTPS site block for `www.averidi.com`. Import it before any catch-all `handle` or reverse-proxy rule. This is an ingress-only configuration artifact; it is not a change to the sales website repository or its Next.js configuration.

The snippet assumes the Dashboard process runs on the same host and listens only on `127.0.0.1:3000`. If the deployed Dashboard is on another host or container network, replace that upstream with the actual private, authenticated/restricted upstream before deployment. Do not expose port 3000 publicly. Trust `X-Dashboard-Client-IP` only when this ingress is the exclusive path to the application and overwrites the header as shown.

## Authentication and authorization

- Keep Dashboard login independent. Its configured Dashboard authentication provider or Dashboard-owned password flow creates a Dashboard-only session.
- Do not enable SSO or forward the sales website's session cookie.
- A successful login establishes identity only; Dashboard workspace membership, role, subscription entitlement, and release eligibility remain separate checks.
- The cross-product contract endpoints remain inactive until a real, trusted issuer and consumer are configured. They require purpose-bound, short-lived signed bearer tokens; browser cookies are not an integration credential. The current contract covers explicitly defined subscription/navigation reads, not a general proxy to the sales website.
- Do not set `DASHBOARD_EXTERNAL_INTEGRATIONS_ENABLED=true` as a workaround: the source-level lock intentionally prevents activation until the contract and both sides of the integration have been reviewed.

## Deployment boundary and outstanding external work

This repository change prepares the Dashboard-side ingress route only. It does not provision or alter DNS, TLS, hosting, the website, or production infrastructure. Before deployment, the operator responsible for the separately managed ingress must confirm the actual Dashboard upstream, route ordering, process isolation, HTTPS behavior, logging, and rollback. The Dashboard's own production database, storage, worker, identity configuration, and release settings must also be provisioned independently.

The Dashboard contract cannot exchange live sales-site data until a trusted token issuer and a consumer/bridge are configured. Since the sales website source/configuration is explicitly out of scope, that consumer must be implemented in a separately managed integration component or another approved system; do not invent credentials or enable the locked endpoints.
