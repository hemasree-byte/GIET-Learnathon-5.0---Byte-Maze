import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const SCRYPT_KEY_LENGTH = 32;
const SCRYPT_OPTIONS = { N: 16_384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 } as const;

export function hashPassword(password: string): string {
	const salt = randomBytes(16);
	const derived = scryptSync(password, salt, SCRYPT_KEY_LENGTH, SCRYPT_OPTIONS);
	return [
		'scrypt',
		`N=${SCRYPT_OPTIONS.N},r=${SCRYPT_OPTIONS.r},p=${SCRYPT_OPTIONS.p}`,
		salt.toString('base64'),
		derived.toString('base64')
	].join('$');
}

export function verifyPassword(password: string, stored: string): boolean {
	if (stored.startsWith('scrypt$')) {
		const parts = stored.split('$');
		if (parts.length !== 4 || parts[1] !== 'N=16384,r=8,p=1') return false;
		const salt = Buffer.from(parts[2], 'base64');
		const expected = Buffer.from(parts[3], 'base64');
		if (salt.length !== 16 || expected.length !== SCRYPT_KEY_LENGTH) return false;
		const actual = scryptSync(password, salt, SCRYPT_KEY_LENGTH, SCRYPT_OPTIONS);
		return timingSafeEqual(actual, expected);
	}

	// Support the seeded legacy format so existing installations can migrate on login.
	const parts = stored.split(':');
	if (parts.length !== 2) return false;
	const [scheme, hash] = parts;
	if (scheme !== 'sha256' || !hash) return false;
	const actual = createHash('sha256').update(password).digest();
	const expected = Buffer.from(hash, 'hex');
	if (actual.length !== expected.length) return false;
	return timingSafeEqual(actual, expected);
}
