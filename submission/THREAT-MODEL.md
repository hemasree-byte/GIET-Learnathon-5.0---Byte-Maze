# Threat model

## Assets

- Student identities, rooms, credentials, session tokens, grievance descriptions, comments, and uploaded images.
- Warden-only access to the cross-student grievance queue and status-management capability.
- Database integrity and uploaded attachment confidentiality.

## Actors and trust boundaries

- A student is trusted to access and modify only their own open grievance.
- A warden is trusted to view all grievances and change workflow status, but not to edit student-authored content through this API.
- The browser is an untrusted client. Its route guards and local storage are convenience/UI controls, not authorization controls.
- The API boundary is authoritative for authentication, authorization, validation, and file access.
- SQLite and the uploads directory are local server-side boundaries and must not be exposed by static hosting.

## Important attack paths

1. A student changes a grievance, comment, or attachment ID to read or modify another student's record. Object-level checks now compare the authenticated user to the grievance owner.
2. An attacker replays an old or logged-out cookie. Sessions now have server-side expiry and logout deletion, with hardened cookie attributes.
3. A cross-origin site attempts a cookie-authenticated state change. SameSite cookies and exact origin allowlisting reduce this CSRF path.
4. An attacker submits a large body, oversized file, misleading MIME type, or traversal filename. Request limits, field limits, image signatures, random storage names, and safe file opening address this path.
5. An attacker uses repeated credential guesses or malformed requests to cause account compromise or information disclosure. Login throttling, generic authentication errors, and generic internal errors reduce the impact.

## Security objectives

Confidentiality is enforced per grievance owner; integrity is enforced per role and workflow state; availability is protected by bounded request/file sizes and login throttling; and operational errors avoid returning filesystem, SQLite, or stack details to clients.
