import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminDb, adminFieldValue } from "@/lib/firebaseAdmin";
import { verifyUserFromRequest } from "@/lib/serverAuth";
import { verifyPin } from "@/lib/serverSecurity";
import { createVaultSession } from "@/lib/vaultSession";

// handles vault unlock with PIN and sets session cookie
// kinda important endpoint because it decides access level
export async function POST(request) {
	try {
		// get user from request
		const userId = await verifyUserFromRequest(request);

		// get pin from body
		const { pin } = await request.json();

		const userRef = adminDb.collection("users").doc(userId);
		const userSnap = await userRef.get();

		if (!userSnap.exists) {
			return NextResponse.json({ error: "Vault not found" }, { status: 404 });
		}

		const userData = userSnap.data();

		let mode = null;

		// check standard pin first
		if (await verifyPin(pin, userData.standardPinHash)) {
			mode = "standard";
		}

		// then check protected (overwrites if both somehow match)
		if (await verifyPin(pin, userData.protectedPinHash)) {
			mode = "protected";
		}

		// save attempt to logs (success or fail)
		await userRef.collection("accessLogs").add({
			type: mode ? `${mode}_access` : "failed_pin",
			details: {
				message: mode
					? `Vault unlocked with ${mode} access.`
					: "Failed PIN attempt.",
			},
			createdAt: adminFieldValue.serverTimestamp(),
		});

		// if no mode matched -> wrong pin
		if (!mode) {
			return NextResponse.json({ error: "Incorrect PIN" }, { status: 401 });
		}

		// create session token for vault access
		const vaultToken = createVaultSession({ userId, mode });

		const cookieStore = await cookies();

		// store token in httpOnly cookie
		cookieStore.set("vaultMode", vaultToken, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "strict",
			path: "/",
			maxAge: 60 * 3, // short session (3 mins)
		});

		return NextResponse.json({ mode });
	} catch (error) {
		// not logging error here on purpose (maybe should later)
		return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
	}
}
