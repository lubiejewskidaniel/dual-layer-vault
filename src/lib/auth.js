// This file is a helper for authentication.
// Instead of using Firebase functions everywhere in the app,
// we wrap them into simple functions like registerUser, loginUser, logoutUser or password recovery.
// This makes the code cleaner, easier to read, and avoids repeating the same logic.

import {
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
	signOut,
	sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "./firebase";

// Register new user
export function registerUser(email, password) {
	return createUserWithEmailAndPassword(auth, email, password);
}

// Login existing user
export function loginUser(email, password) {
	return signInWithEmailAndPassword(auth, email, password);
}

// Logout user
export function logoutUser() {
	return signOut(auth);
}

// Reset password (send email with reset link)
export function resetPassword(email) {
	return sendPasswordResetEmail(auth, email);
}
