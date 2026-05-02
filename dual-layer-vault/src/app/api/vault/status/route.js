import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";
import { verifyUserFromRequest } from "@/lib/serverAuth";

// simple endpoint to check if vault exists for user
// used before showing pin setup / login screen
export async function GET(request) {
	try {
		// check firebase user from request first
		const userId = await verifyUserFromRequest(request);

		// look for user's vault document
		const userSnap = await adminDb.collection("users").doc(userId).get();

		// if no vault yet, frontend can show setup screen
		if (!userSnap.exists) {
			return NextResponse.json({
				exists: false,
				standardPinHint: "",
			});
		}

		const userData = userSnap.data();

		// vault exists, only sending safe info back
		return NextResponse.json({
			exists: true,
			standardPinHint: userData.standardPinHint || "",
		});
	} catch (error) {
		// probably auth issue, but log it anyway
		console.error("GET /api/vault/status error:", error);

		return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
	}
}
