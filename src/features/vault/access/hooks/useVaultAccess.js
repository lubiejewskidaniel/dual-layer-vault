import { logoutUser } from "@/lib/auth";
import { authFetch } from "@/lib/authFetch";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";

// hook for vault unlock screen
export function useVaultAccess(router) {
	const [user, setUser] = useState(null);
	const [standardPinHint, setStandardPinHint] = useState("");
	const [pin, setPin] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(true);
	const [showHint, setShowHint] = useState(false);

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
			if (!currentUser) {
				router.push("/login");
				return;
			}

			// check if user already has vault setup
			const response = await authFetch(currentUser, "/api/vault/status");

			if (!response.ok) {
				router.push("/login");
				return;
			}

			const data = await response.json();

			if (!data.exists) {
				router.push("/setup-vault");
				return;
			}

			setUser(currentUser);
			setStandardPinHint(data.standardPinHint || "");
			setLoading(false);
		});

		return () => unsubscribe();
	}, [router]);

	async function unlockVault() {
		setError("");

		if (!user) {
			setError("Vault session not ready. Please try again.");
			return;
		}

		try {
			const token = await user.getIdToken();

			// direct fetch here because this endpoint creates vault session cookie
			const response = await fetch("/api/vault/unlock", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`, // firebase token for backend check
				},
				body: JSON.stringify({ pin }),
			});

			const data = await response.json();

			if (!response.ok) {
				setError(data.error || "Incorrect PIN. Please try again.");
				setPin(""); // clear wrong pin
				return;
			}

			// keep mode in sessionStorage for UI display
			sessionStorage.setItem("accessMode", data.mode);
			router.push("/dashboard");
		} catch {
			setError("Could not unlock vault. Please try again.");
		}
	}

	async function logout() {
		await logoutUser();

		// clear local vault mode on logout
		sessionStorage.removeItem("accessMode");

		router.push("/login");
	}

	return {
		user,
		standardPinHint,
		pin,
		setPin,
		error,
		loading,
		showHint,
		setShowHint,
		unlockVault,
		logout,
	};
}
