import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminDb, adminFieldValue } from "@/lib/firebaseAdmin";
import { verifyUserFromRequest } from "@/lib/serverAuth";
import { hashPin, verifyPin } from "@/lib/serverSecurity";
import { verifyVaultSession } from "@/lib/vaultSession";

export async function GET(request) {
	try {
		// check logged user before showing any vault settings
		const userId = await verifyUserFromRequest(request);

		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;

		// settings page should only work in standard mode
		const mode = verifyVaultSession(vaultToken, userId);

		if (mode !== "standard") {
			return NextResponse.json({ error: "Forbidden" }, { status: 403 });
		}

		// get user vault document
		const userSnap = await adminDb.collection("users").doc(userId).get();

		if (!userSnap.exists) {
			return NextResponse.json({ error: "Vault not found" }, { status: 404 });
		}

		const userData = userSnap.data();

		// only return the hint, never the pin hash
		return NextResponse.json({
			standardPinHint: userData.standardPinHint || "",
		});
	} catch (error) {
		console.error("GET /api/vault/settings error:", error);

		return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
	}
}

export async function PUT(request) {
	try {
		// user must be signed in first
		const userId = await verifyUserFromRequest(request);

		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;
		const mode = verifyVaultSession(vaultToken, userId);

		// bit strict here because PIN change starts from standard vault
		if (mode !== "standard") {
			return NextResponse.json({ error: "Forbidden" }, { status: 403 });
		}

		// get values from form
		const {
			currentStandardPin,
			newStandardPin,
			newProtectedPin,
			standardPinHint,
		} = await request.json();

		// quick check if something is missing
		if (
			!currentStandardPin ||
			!newStandardPin ||
			!newProtectedPin ||
			!standardPinHint
		) {
			return NextResponse.json(
				{ error: "Missing required fields." },
				{ status: 400 },
			);
		}

		// pins must stay numeric, keeping it simple
		if (
			!/^\d{4,}$/.test(currentStandardPin) ||
			!/^\d{4,}$/.test(newStandardPin) ||
			!/^\d{4,}$/.test(newProtectedPin)
		) {
			return NextResponse.json(
				{ error: "All PINs must be at least 4 digits and numeric." },
				{ status: 400 },
			);
		}

		// dont allow same pin for both vault levels
		if (newStandardPin === newProtectedPin) {
			return NextResponse.json(
				{ error: "Standard and protected PINs must be different." },
				{ status: 400 },
			);
		}

		// hint cannot be empty after spaces removed
		if (!standardPinHint.trim()) {
			return NextResponse.json(
				{ error: "Please add a standard PIN hint." },
				{ status: 400 },
			);
		}

		const userRef = adminDb.collection("users").doc(userId);
		const userSnap = await userRef.get();

		if (!userSnap.exists) {
			return NextResponse.json({ error: "Vault not found" }, { status: 404 });
		}

		const userData = userSnap.data();

		// compare typed current pin with saved hash
		const isCurrentStandardPinCorrect = await verifyPin(
			currentStandardPin,
			userData.standardPinHash,
		);

		if (!isCurrentStandardPinCorrect) {
			// save failed attempt, useful for access logs page
			await userRef.collection("accessLogs").add({
				type: "failed_pin_reset",
				details: {
					message: "Failed PIN reset attempt.",
				},
				createdAt: adminFieldValue.serverTimestamp(),
			});

			return NextResponse.json(
				{ error: "Current standard PIN is incorrect." },
				{ status: 401 },
			);
		}

		// hash both new pins before saving
		await userRef.update({
			standardPinHash: await hashPin(newStandardPin),
			protectedPinHash: await hashPin(newProtectedPin),
			standardPinHint: standardPinHint.trim(),
			updatedAt: adminFieldValue.serverTimestamp(),
		});

		// add normal log after successful update
		await userRef.collection("accessLogs").add({
			type: "pins_updated",
			details: {
				message: "Vault PINs were updated.",
			},
			createdAt: adminFieldValue.serverTimestamp(),
		});

		// lock vault after pin change so user logs in again
		cookieStore.delete("vaultMode");

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("PUT /api/vault/settings error:", error);

		return NextResponse.json(
			{ error: "Unable to update PINs." },
			{ status: 500 },
		);
	}
}
