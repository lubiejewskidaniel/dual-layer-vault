import { authFetch } from "@/lib/authFetch";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";

// hook for loading and updating vault settings
export function useVaultSettings(router) {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);

	const [currentStandardPin, setCurrentStandardPin] = useState("");
	const [newStandardPin, setNewStandardPin] = useState("");
	const [newProtectedPin, setNewProtectedPin] = useState("");
	const [standardPinHint, setStandardPinHint] = useState("");

	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
			if (!currentUser) {
				router.push("/login");
				return;
			}

			// only standard vault access can open settings
			const response = await authFetch(currentUser, "/api/vault/settings");

			if (!response.ok) {
				router.push("/vault-access");
				return;
			}

			const data = await response.json();

			setUser(currentUser);
			setStandardPinHint(data.standardPinHint || "");
			setLoading(false);
		});

		return () => unsubscribe();
	}, [router]);

	async function updateSettings() {
		setError("");
		setSuccess("");
		setSaving(true);

		try {
			if (!user) {
				setError("Vault session is not ready. Please try again.");
				return;
			}

			// quick frontend checks before sending to api
			if (
				currentStandardPin.length < 4 ||
				newStandardPin.length < 4 ||
				newProtectedPin.length < 4
			) {
				setError("All PINs must be at least 4 digits.");
				return;
			}

			if (newStandardPin === newProtectedPin) {
				setError("Standard and protected PINs must be different.");
				return;
			}

			if (!standardPinHint.trim()) {
				setError("Please add a standard PIN hint.");
				return;
			}

			const response = await authFetch(user, "/api/vault/settings", {
				method: "PUT",
				body: JSON.stringify({
					currentStandardPin,
					newStandardPin,
					newProtectedPin,
					standardPinHint,
				}),
			});

			const data = await response.json();

			if (!response.ok) {
				setError(data.error || "Unable to update PINs.");
				return;
			}

			setSuccess(
				"Vault PINs updated successfully. Please unlock your vault again.",
			);

			// clear sensitive input after successful update
			setCurrentStandardPin("");
			setNewStandardPin("");
			setNewProtectedPin("");

			sessionStorage.removeItem("accessMode"); // old mode should not stay active

			setTimeout(() => {
				router.push("/vault-access");
			}, 1400);
		} catch {
			// generic message so user is not stuck with no feedback
			setError("Unable to update PINs. Please try again.");
		} finally {
			setSaving(false);
		}
	}

	return {
		user,
		loading,
		saving,
		error,
		success,

		currentStandardPin,
		setCurrentStandardPin,
		newStandardPin,
		setNewStandardPin,
		newProtectedPin,
		setNewProtectedPin,
		standardPinHint,
		setStandardPinHint,

		updateSettings,
	};
}
