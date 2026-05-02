import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminDb, adminFieldValue } from "@/lib/firebaseAdmin";
import { verifyUserFromRequest } from "@/lib/serverAuth";
import { verifyVaultSession } from "@/lib/vaultSession";

export async function GET(request) {
	try {
		// who is calling this endpoint
		const userId = await verifyUserFromRequest(request);

		// get vault session from cookies (simple approach)
		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;
		const mode = verifyVaultSession(vaultToken, userId);

		// if vault not unlocked -> no access
		if (!mode) {
			return NextResponse.json({ error: "Vault locked" }, { status: 403 });
		}

		// build firestore query
		let query = adminDb
			.collection("users")
			.doc(userId)
			.collection("entries")
			.orderBy("createdAt", "desc")
			.limit(6); // limit for now, maybe increase later

		// hide protected entries in standard mode
		if (mode === "standard") {
			query = query.where("sensitivity", "==", "standard");
		}

		const snapshot = await query.get();

		// map firestore docs -> plain objects
		const entries = snapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
			createdAt: null, // not needed here tbh
			updatedAt: null,
		}));

		return NextResponse.json({ entries, mode });
	} catch (error) {
		// debug log
		console.error("GET /api/entries error:", error);

		return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
	}
}

export async function POST(request) {
	try {
		// verify user again (yeah repeated but fine)
		const userId = await verifyUserFromRequest(request);

		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;
		const mode = verifyVaultSession(vaultToken, userId);

		// block if vault locked
		if (!mode) {
			return NextResponse.json({ error: "Vault locked" }, { status: 403 });
		}

		// get request body
		const body = await request.json();

		// basic validation, nothing advanced
		if (!body.title || !body.category || !body.content) {
			return NextResponse.json(
				{ error: "Missing required fields." },
				{ status: 400 },
			);
		}

		// decide sensitivity depending on mode
		const finalSensitivity =
			mode === "standard" ? "standard" : body.sensitivity || "standard";

		// save new entry to db
		await adminDb.collection("users").doc(userId).collection("entries").add({
			title: body.title.trim(), // clean spaces
			category: body.category,
			content: body.content.trim(),
			sensitivity: finalSensitivity,
			createdAt: adminFieldValue.serverTimestamp(),
			updatedAt: adminFieldValue.serverTimestamp(),
		});

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("POST /api/entries error:", error);

		return NextResponse.json(
			{ error: "Could not save entry." },
			{ status: 500 },
		);
	}
}
