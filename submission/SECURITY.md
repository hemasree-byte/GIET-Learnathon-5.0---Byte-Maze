# Security posture

HostelGrievance is a local university hostel grievance portal with student and warden roles. The hardened API now treats the server-side session and role as authoritative, limits the request and upload surface, and avoids exposing implementation errors to clients.

Implemented controls:

- Students can only list, view, comment on, edit, and download attachments for their own grievances. Wardens retain management access.
- Session cookies are HttpOnly, SameSite=Lax, and Secure in production. Server-side logout deletes the session and expired sessions are rejected.
- Passwords use salted scrypt hashes. Existing legacy SHA-256 records are upgraded after a successful login.
- Login failures are rate-limited per email within a rolling window.
- CORS is restricted to configured frontend origins; unexpected origins are rejected.
- JSON and multipart request bodies are bounded. Titles, descriptions, comments, and attachments have explicit size limits.
- Uploads require an allowed image MIME type and matching file signature. Storage names are random, path-safe names and cannot overwrite an existing file.
- API responses are not cacheable and include nosniff and referrer-policy headers. Unexpected errors return a generic message while the server logs the detail.

Deployment assumptions:

- Run the API behind HTTPS in production with `NODE_ENV=production`.
- Set `HOSTEL_ALLOWED_ORIGINS` to the exact deployed frontend origins.
- Keep `data/hostel.db` and `uploads/` outside public static hosting and restrict filesystem permissions to the service account.
- Replace the development seed accounts and use a production secret/identity provisioning process before deployment.

Remaining risks include the intentionally small local SQLite deployment model, in-memory login throttling that is not shared across multiple API instances, and the legacy password compatibility path until all users have logged in once after migration.
