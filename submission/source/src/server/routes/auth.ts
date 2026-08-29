import { Hono } from 'hono';
import type { AppEnv } from '../env.ts';
import { createSession, clearSessionCookie, destroySession, optionalToken, requireUser, setSessionCookie } from '../auth/session.ts';
import { hashPassword, verifyPassword } from '../auth/passwords.ts';
import { findUserByEmail } from '../db/queries.ts';
import { toPublicUser } from '../db/map.ts';
import { HttpError } from '../http/errors.ts';

export const authRoutes = new Hono<AppEnv>();

const failedLogins = new Map<string, { count: number; firstAttemptAt: number }>();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_LOGINS = 5;

function checkLoginRateLimit(email: string): void {
	const entry = failedLogins.get(email);
	if (!entry) return;
	if (Date.now() - entry.firstAttemptAt >= LOGIN_WINDOW_MS) {
		failedLogins.delete(email);
		return;
	}
	if (entry.count >= MAX_FAILED_LOGINS) {
		throw new HttpError(429, 'rate_limited', 'Too many sign-in attempts. Try again later.');
	}
}

function recordFailedLogin(email: string): void {
	const now = Date.now();
	const entry = failedLogins.get(email);
	if (!entry || now - entry.firstAttemptAt >= LOGIN_WINDOW_MS) {
		failedLogins.set(email, { count: 1, firstAttemptAt: now });
		return;
	}
	entry.count += 1;
}

function clearFailedLogins(email: string): void {
	failedLogins.delete(email);
}

authRoutes.post('/login', async (c) => {
	const db = c.get('db');
	let body: unknown;
	try {
		body = await c.req.json();
	} catch {
		throw new HttpError(400, 'bad_request', 'Request body must be JSON.');
	}
	if (!body || typeof body !== 'object') {
		throw new HttpError(400, 'bad_request', 'Request body must be JSON.');
	}
	const email = 'email' in body && typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
	const password = 'password' in body && typeof body.password === 'string' ? body.password : '';
	if (!email || !password) {
		throw new HttpError(400, 'bad_request', 'Email and password are required.');
	}
	if (email.length > 254 || password.length > 1024) {
		throw new HttpError(400, 'bad_request', 'Invalid email or password.');
	}
	checkLoginRateLimit(email);
	const user = findUserByEmail(db, email);
	if (!user || !verifyPassword(password, user.password_hash)) {
		recordFailedLogin(email);
		throw new HttpError(401, 'unauthenticated', 'Invalid email or password.');
	}
	clearFailedLogins(email);
	if (user.password_hash.startsWith('sha256:')) {
		db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(password), user.id);
	}
	const token = createSession(db, user.id);
	setSessionCookie(c, token);
	return c.json({ user: toPublicUser(user) });
});

authRoutes.post('/logout', (c) => {
	const token = optionalToken(c);
	if (token) destroySession(c.get('db'), token);
	clearSessionCookie(c);
	return c.json({ ok: true });
});

authRoutes.get('/me', (c) => {
	const db = c.get('db');
	const user = requireUser(c, db);
	return c.json({ user: toPublicUser(user) });
});
