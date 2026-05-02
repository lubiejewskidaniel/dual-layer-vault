import { authFetch } from "@/lib/authFetch";
import { logoutUser } from "@/lib/auth";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";

export function useDashboardEntries(router) {
	const [user, setUser] = useState(null);
	const [accessMode, setAccessMode] = useState(null);
	const [entries, setEntries] = useState([]);
	const [loading, setLoading] = useState(true);

	async function loadEntries(currentUser) {
		setLoading(true);

		const response = await authFetch(currentUser, "/api/entries");

		if (!response.ok) {
			router.push("/vault-access");
			return;
		}

		const data = await response.json();

		setEntries(data.entries);
		setAccessMode(data.mode);
		setLoading(false);
	}

	useEffect(() => {
		const unsub = onAuthStateChanged(auth, async (currentUser) => {
			if (!currentUser) {
				router.push("/login");
				return;
			}

			setUser(currentUser);
			await loadEntries(currentUser);
		});

		return () => unsub();
	}, [router]);

	async function deleteEntry(entryId) {
		if (!user) return;

		await authFetch(user, `/api/entries/${entryId}`, {
			method: "DELETE",
		});

		await loadEntries(user);
	}

	async function logout() {
		sessionStorage.removeItem("accessMode");
		await logoutUser();
		router.push("/");
	}

	return {
		user,
		accessMode,
		entries,
		loading,
		deleteEntry,
		logout,
	};
}
