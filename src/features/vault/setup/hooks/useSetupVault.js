import { authFetch } from "@/lib/authFetch";
import { logoutUser } from "@/lib/auth";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";

// hook for first vault setup after registration/login
export function useSetupVault(router) {
	const [user, setUser] = useState(null);
	const [standardPin, setStandardPin] = useState("");
	const [protectedPin, setProtectedPin] = useState("");
	const [standardPinHint, setStandardPinHint] = useState("");
	const [error, setError] = useState("");

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
			if (!currentUser) {
				router.push("/login");
				return;
			}

			// check if vault already exists before showing setup
			const response = await authFetch(currentUser, "/api/vault/status");

			if (!response.ok) {
				router.push("/login");
				return;
			}

			const data = await response.json();

			// user should not setup vault twice
			if (data.exists) {
				router.push("/vault-access");
				return;
			}

			setUser(currentUser);
		});

		return () => unsubscribe();
	}, [router]);

	async function setupVault() {
		setError("");

		if (!user) {
			setError("User session not found. Please log in again.");
			return;
		}

		// basic frontend validation, backend still checks again
		if (standardPin.length < 4 || protectedPin.length < 4) {
			setError("PINs must be at least 4 digits.");
			return;
		}

		if (standardPin === protectedPin) {
			setError("Standard and protected PINs must be different.");
			return;
		}

		// hint should exist but not contain the real pin
		if (standardPinHint.trim().length === 0) {
			setError("Please add a standard PIN hint.");
			return;
		}

		const response = await authFetch(user, "/api/vault/setup", {
			method: "POST",
			body: JSON.stringify({
				email: user.email,
				standardPin,
				protectedPin,
				standardPinHint,
			}),
		});

		const data = await response.json();

		if (!response.ok) {
			setError(data.error || "Could not create vault.");
			return;
		}

		// after setup user needs to unlock vault normally
		router.push("/vault-access");
	}

	async function logout() {
		await logoutUser();

		// remove old local access mode just in case
		sessionStorage.removeItem("accessMode");

		router.push("/login");
	}

	return {
		user,
		standardPin,
		setStandardPin,
		protectedPin,
		setProtectedPin,
		standardPinHint,
		setStandardPinHint,
		error,
		setupVault,
		logout,
	};
}
