import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminDb } from "@/lib/firebaseAdmin";
import { verifyUserFromRequest } from "@/lib/serverAuth";
import { verifyVaultSession } from "@/lib/vaultSession";

export async function GET(request) {
	try {
		// check if user is actually logged in (basic auth check)
		const userId = await verifyUserFromRequest(request);

		// get cookies from request
		const cookieStore = await cookies();
		const vaultToken = cookieStore.get("vaultMode")?.value;

		// verify if user is in correct vault mode
		const mode = verifyVaultSession(vaultToken, userId);

		// only allow protected mode to see logs
		if (mode !== "protected") {
			// just block access if not correct mode
			return NextResponse.json({ error: "Forbidden" }, { status: 403 });
		}

		// get latest 30 access logs from firestore
		const snapshot = await adminDb
			.collection("users")
			.doc(userId)
			.collection("accessLogs")
			.orderBy("createdAt", "desc") // newest first
			.limit(30) // limit so it doesnt overload
			.get();

		// convert firestore docs into normal objects
		const logs = snapshot.docs.map((doc) => {
			const data = doc.data();

			return {
				id: doc.id,
				...data,
				// convert timestamp into readable format
				createdAt: data.createdAt
					? data.createdAt.toDate().toISOString()
					: null, // fallback if somehow missing
			};
		});

		// return logs to frontend
		return NextResponse.json({ logs });
	} catch (error) {
		// log error just in case something breaks
		console.error("GET /api/access-logs error:", error);

		// generic error response
		return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
	}
}
