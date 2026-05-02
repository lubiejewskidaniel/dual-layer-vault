import admin from "firebase-admin";

// firebase admin setup (server side only, not for frontend)
// needed to access db + verify users securely
if (!admin.apps.length) {
	admin.initializeApp({
		credential: admin.credential.cert({
			// these come from .env file (firebase project config)
			projectId: process.env.FIREBASE_PROJECT_ID,
			clientEmail: process.env.FIREBASE_CLIENT_EMAIL,

			// env stores new lines as \n so we fix it here
			// otherwise firebase throws weird error on start
			privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
		}),
	});
}

// expose firebase admin tools for rest of backend
// auth - for verifying tokens
export const adminAuth = admin.auth();

// firestore db instance main database access
export const adminDb = admin.firestore();

// helper for timestamps like serverTimestam
export const adminFieldValue = admin.firestore.FieldValue;
