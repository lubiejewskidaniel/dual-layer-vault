import bcrypt from "bcryptjs";

// small helper for PIN security (nothing too complex here)
export async function hashPin(pin) {
	// hash the pin before saving to db
	// 12 rounds is decent balance (secure enough + not too slow)
	return await bcrypt.hash(pin, 12);
}

export async function verifyPin(pin, hashedPin) {
	// compare entered pin with stored hash
	// bcrypt handles hashing internally so we dont do it manually
	return await bcrypt.compare(pin, hashedPin);
}
