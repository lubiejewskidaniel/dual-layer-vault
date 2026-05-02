import { NextResponse } from "next/server";
import { adminDb, adminFieldValue } from "@/lib/firebaseAdmin";
import { verifyUserFromRequest } from "@/lib/serverAuth";
import { hashPin } from "@/lib/serverSecurity";

export async function POST(request) {
	try {
		const userId = await verifyUserFromRequest(request);

		const { email, standardPin, protectedPin, standardPinHint } =
			await request.json();

		if (!standardPin || !protectedPin || !standardPinHint) {
			return NextResponse.json(
				{ error: "Missing required fields." },
				{ status: 400 },
			);
		}

		if (!/^\d{4,}$/.test(standardPin) || !/^\d{4,}$/.test(protectedPin)) {
			return NextResponse.json(
				{ error: "PINs must be at least 4 digits and numeric." },
				{ status: 400 },
			);
		}

		if (standardPin === protectedPin) {
			return NextResponse.json(
				{ error: "Standard and protected PINs must be different." },
				{ status: 400 },
			);
		}

		if (!standardPinHint.trim()) {
			return NextResponse.json(
				{ error: "Please add a standard PIN hint." },
				{ status: 400 },
			);
		}

		const userRef = adminDb.collection("users").doc(userId);
		const userSnap = await userRef.get();

		if (userSnap.exists) {
			return NextResponse.json(
				{ error: "Vault already exists." },
				{ status: 409 },
			);
		}

		await userRef.set({
			email,
			standardPinHash: await hashPin(standardPin),
			protectedPinHash: await hashPin(protectedPin),
			standardPinHint: standardPinHint.trim(),
			createdAt: adminFieldValue.serverTimestamp(),
		});

		await userRef.collection("accessLogs").add({
			type: "vault_created",
			details: {
				message: "Vault was created.",
			},
			createdAt: adminFieldValue.serverTimestamp(),
		});

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("POST /api/vault/setup error:", error);

		return NextResponse.json(
			{ error: "Could not create vault." },
			{ status: 500 },
		);
	}
}
