import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminDb, adminFieldValue } from "@/lib/firebaseAdmin";
import { verifyUserFromRequest } from "@/lib/serverAuth";
import { verifyVaultSession } from "@/lib/vaultSession";

export async function GET(request, { params }) {
	try {
		// get entry id from params
		const { id } = await params;

		// check user auth first
		const userId = await verifyUserFromRequest(request);

		// grab vault cookie
		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;

		// verify vault access (standard or protected)
		const mode = verifyVaultSession(vaultToken, userId);

		// if no mode -> vault locked
		if (!mode) {
			return NextResponse.json({ error: "Vault locked" }, { status: 403 });
		}

		// fetch specific entry from db
		const entrySnap = await adminDb
			.collection("users")
			.doc(userId)
			.collection("entries")
			.doc(id)
			.get();

		// if entry doesnt exist just return 404
		if (!entrySnap.exists) {
			return NextResponse.json({ error: "Entry not found" }, { status: 404 });
		}

		// basic object mapping (could prob clean this later)
		const entry = {
			id: entrySnap.id,
			...entrySnap.data(),
			createdAt: null, // not used here for now
			updatedAt: null,
		};

		// block protected entries if user only in standard mode
		if (mode === "standard" && entry.sensitivity === "protected") {
			return NextResponse.json({ error: "Forbidden" }, { status: 403 });
		}

		// return entry + current mode
		return NextResponse.json({ entry, mode });
	} catch (error) {
		console.error("GET /api/entries/[id] error:", error);
		return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
	}
}

export async function PUT(request, { params }) {
	try {
		const { id } = await params;

		// verify user again (maybe could be refactored later)
		const userId = await verifyUserFromRequest(request);

		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;
		const mode = verifyVaultSession(vaultToken, userId);

		if (!mode) {
			return NextResponse.json({ error: "Vault locked" }, { status: 403 });
		}

		// parse request body
		const body = await request.json();

		// simple validation (nothing fancy)
		if (!body.title || !body.category || !body.content) {
			return NextResponse.json(
				{ error: "Missing required fields." },
				{ status: 400 },
			);
		}

		const entryRef = adminDb
			.collection("users")
			.doc(userId)
			.collection("entries")
			.doc(id);

		const entrySnap = await entryRef.get();

		if (!entrySnap.exists) {
			return NextResponse.json({ error: "Entry not found" }, { status: 404 });
		}

		const existingEntry = entrySnap.data();

		// prevent editing protected stuff in standard mode
		if (mode === "standard" && existingEntry.sensitivity === "protected") {
			return NextResponse.json({ error: "Forbidden" }, { status: 403 });
		}

		// decide final sensitivity (bit hacky but works)
		const finalSensitivity =
			mode === "standard" ? "standard" : body.sensitivity || "standard";

		// update entry in db
		await entryRef.update({
			title: body.title.trim(), // remove spaces just in case
			category: body.category,
			content: body.content.trim(),
			sensitivity: finalSensitivity,
			updatedAt: adminFieldValue.serverTimestamp(), // auto timestamp
		});

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("PUT /api/entries/[id] error:", error);
		return NextResponse.json(
			{ error: "Could not update entry." },
			{ status: 500 },
		);
	}
}

export async function DELETE(request, { params }) {
	try {
		const { id } = await params;

		// same auth flow again (yeah bit repetitive tbh)
		const userId = await verifyUserFromRequest(request);

		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;
		const mode = verifyVaultSession(vaultToken, userId);

		if (!mode) {
			return NextResponse.json({ error: "Vault locked" }, { status: 403 });
		}

		const entryRef = adminDb
			.collection("users")
			.doc(userId)
			.collection("entries")
			.doc(id);

		const entrySnap = await entryRef.get();

		if (!entrySnap.exists) {
			return NextResponse.json({ error: "Entry not found" }, { status: 404 });
		}

		const entry = entrySnap.data();

		// again block protected delete in standard mode
		if (mode === "standard" && entry.sensitivity === "protected") {
			return NextResponse.json({ error: "Forbidden" }, { status: 403 });
		}

		// delete entry from db
		await entryRef.delete();

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("DELETE /api/entries/[id] error:", error);
		return NextResponse.json(
			{ error: "Could not delete entry." },
			{ status: 500 },
		);
	}
}
