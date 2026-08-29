# HostelGrievance — Hardened University Portal
> **GIET Learnathon 5.0 — Pre-Launch Security Hardening Challenge**  
> **Organized in partnership with Medicover Hospitals**

[![Tests](https://img.shields.io/badge/Vitest-16%2F16%20Passed-brightgreen)](#run-tests--verification)
[![TypeScript](https://img.shields.io/badge/TypeScript-0%20Errors-blue)](#run-tests--verification)
[![Security Hardening](https://img.shields.io/badge/Security%20Hardening-Complete-success)](#-security-hardening-register-summary)

---

### 👥 Squad Information
- **Squad Name**: **Byte Maze**
- **Squad Members**:
  - **Hemalata Naram** (Squad Leader)
  - **Barsha Rani Kaibarta**
- **Public Repository**: [https://github.com/hemasree-byte/GIET-Learnathon-5.0---Byte-Maze](https://github.com/hemasree-byte/GIET-Learnathon-5.0---Byte-Maze)

---

## 📑 Submission Package Navigation

All required submission documents and artifacts are packaged in the [`submission/`](./submission) directory:

| Document | Description | Direct Link |
| :--- | :--- | :--- |
| **Security Hardening Register** | Formal record of findings, risks, remediations, verifications, and residual risks (H-01 to H-08) | [📄 `HARDENING.md`](./submission/HARDENING.md) |
| **Security Posture** | High-level summary of security controls, deployment assumptions, and blast radius reduction | [📄 `SECURITY.md`](./submission/SECURITY.md) |
| **Threat Model** | Detailed analysis of assets, actors, trust boundaries, and attack paths | [📄 `THREAT-MODEL.md`](./submission/THREAT-MODEL.md) |
| **Comprehensive Report** | In-depth formal 10–12 page security report with code diffs, diagrams, and operational guidance | [📄 `SECURITY_HARDENING_REPORT.md`](./submission/SECURITY_HARDENING_REPORT.md) |
| **Test Evidence** | Execution logs and verification steps for automated security suites | [📄 `TEST-EVIDENCE/README.md`](./submission/TEST-EVIDENCE/README.md) |
| **Deployment Checklist** | Production environment configuration and operational checklist | [📄 `deployment/README.md`](./submission/deployment/README.md) |
| **Hardened Source Snapshot** | Standalone packaged application source snapshot | [📁 `source/`](./submission/source) |

---

## 🛡️ Security Hardening Register Summary

| ID | Finding | Risk Remediated | Key Implementation |
| :--- | :--- | :--- | :--- |
| **H-01** | **BOLA / IDOR on Grievances, Comments & Attachments** | Unauthorized student access or tampering with other students' records | Centralized `assertCanViewGrievance` authorization checks applied across all object routes. |
| **H-02** | **Session Expiry & Logout Token Replay** | Replay of old or logged-out sessions | Enforced server-side `expires_at` checks on every query; physically delete tokens on logout. |
| **H-03** | **Insecure Session Cookies** | Client-side cookie theft via XSS and CSRF exposure | Configured `HttpOnly: true`, `SameSite: 'Lax'`, and `Secure` in production. |
| **H-04** | **Permissive / Reflexive CORS** | Malicious third-party sites reading authenticated API data | Strict `ALLOWED_ORIGINS` whitelist; unauthorized origins rejected with `403`. |
| **H-05** | **Unsalted SHA-256 Passwords** | Offline database theft and rainbow-table cracking | Migrated to salted `scrypt` hashing (N=16384, r=8, p=1) with transparent auto-migration on login. |
| **H-06** | **Arbitrary File Uploads & Path Traversal** | Shell execution, file overwrites, and path traversal | Magic-byte signature verification, 32-char hex randomized filenames, atomic `wx` writes. |
| **H-07** | **Unbounded Requests & Payloads** | Memory exhaustion DoS and database record bloating | 3MB API body limit, 2MB attachment cap, strict string length bounds on all inputs. |
| **H-08** | **Internal Error / Stack Trace Disclosure** | Information disclosure leaking database schemas and paths | Sanitized JSON responses `{ error, code }` for all 500/404 errors, masking internals. |

---

## 🚀 Quick Start & Evaluation Guide

### 1. Installation
```sh
npm install
```

### 2. Database Initialization
```sh
npm run db:reset
```
*Seeds database with 3 students, 1 warden, 8 grievances, comments, and sample attachments in `data/hostel.db`.*

**Development Credentials**:
| Role | Email | Password |
| :--- | :--- | :--- |
| **Student** | `student@example.test` (also `priya@example.test`, `rohan@example.test`) | `student123` |
| **Warden** | `warden@example.test` | `warden123` |

---

### 3. Run Development Servers
```sh
npm run dev:all
```
- **Frontend (Svelte 5 UI)**: [http://localhost:5173](http://localhost:5173)
- **API (Hono Gateway)**: [http://127.0.0.1:3001](http://127.0.0.1:3001)

---

### 4. Run Tests & Verification

#### Automated Test Suite (16/16 Passed):
```sh
npm test
```

#### TypeScript & Type Diagnostic Check (0 Errors):
```sh
npm run typecheck
```

#### Production Build Verification:
```sh
npm run build
```

---

## 🏛️ Architecture & Trust Boundaries

```
[ Student / Warden Browser ]  (Untrusted)
              │
              ▼ HTTPS (Encrypted)
[ SvelteKit Frontend (Port 5173) ]
              │
              ▼ Reverse Proxy (/api/*)
[ Hono API Gateway (Port 3001) ]  (Authoritative Boundary)
   ├── CORS Whitelist & 3MB Body Limit
   ├── Session DB Validation & Scrypt Cryptography
   ├── `assertCanViewGrievance` Object Auth
   └── Magic-Byte File Validation
              │
       ┌──────┴──────┐
       ▼             ▼
[ SQLite Database ] [ Isolated Uploads ]
(data/hostel.db)    (uploads/)
```

---

## ⚖️ Business Functionality Preservation

All legitimate workflows remain 100% operational:
- **Students**: Sign in, view and filter own grievances, file new tickets with attachments, follow up via comments, and edit open tickets.
- **Wardens**: Sign in, view the global grievance queue, inspect student tickets and attachments, communicate with students via comments, and update status (*Open* ➔ *In Progress* ➔ *Resolved*).
- **Forbidden Actions Correctly Blocked**: Cross-student viewing/editing blocked (`403`), students changing ticket statuses blocked (`403`), editing resolved grievances blocked (`409`), fake image uploads blocked (`400`).

