import crypto from "crypto";

const SECRET = process.env.VAULT_COOKIE_SECRET;

// signing function (kinda like mini JWT but custom)
function sign(value) {
	if (!SECRET) {
		throw new Error("Missing VAULT_COOKIE_SECRET");
	}

	// create hash using secret so token can't be faked easily
	return crypto.createHmac("sha256", SECRET).update(value).digest("hex");
}

export function createVaultSession({ userId, mode }) {
	// build payload with basic data + expiry
	const payload = {
		userId,
		mode,
		exp: Date.now() + 1000 * 60 * 3, // short lifetime on purpose
	};

	// encode payload to string (so we can store in cookie)
	const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
		"base64url",
	);

	// sign encoded data
	const signature = sign(encodedPayload);

	// final token = data + signature
	return `${encodedPayload}.${signature}`;
}

export function verifyVaultSession(token, userId) {
	// no token no access
	if (!token) return null;

	// split token into parts
	const [encodedPayload, signature] = token.split(".");

	// basic validation
	if (!encodedPayload || !signature) return null;

	// recreate signature and compare
	const expectedSignature = sign(encodedPayload);

	// if different - someone modified token
	if (signature !== expectedSignature) return null;

	// decode payload back to object
	const payload = JSON.parse(
		Buffer.from(encodedPayload, "base64url").toString("utf8"),
	);

	// make sure token belongs to current user
	if (payload.userId !== userId) return null;

	// check expiry (important so session is short-lived)
	if (Date.now() > payload.exp) return null;

	// only allow valid modes
	if (payload.mode !== "standard" && payload.mode !== "protected") return null;

	// return mode if everything is valid
	return payload.mode;
}
