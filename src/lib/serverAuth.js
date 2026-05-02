import { adminAuth } from "./firebaseAdmin";

// verifies user based on auth token sent in request header
// using Bearer token approach (standard in most APIs)
export async function verifyUserFromRequest(request) {
	// get Authorization header (should look like: "Bearer TOKEN")
	const authHeader = request.headers.get("authorization");

	// basic check if token exists and has correct format
	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		// no valid token - reject request
		throw new Error("Missing auth token");
	}

	// remove "Bearer " part to get actual token value
	const token = authHeader.split("Bearer ")[1];

	// verify token with Firebase (checks if it's valid and not expired)
	const decodedToken = await adminAuth.verifyIdToken(token);

	// return user id from decoded token
	return decodedToken.uid;
}
