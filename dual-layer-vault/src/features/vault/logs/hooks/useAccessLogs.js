import { authFetch } from "@/lib/authFetch";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";

// hook for fetching access logs and also handling auth redirects
export function useAccessLogs(router) {
	const [user, setUser] = useState(null);
	const [logs, setLogs] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// listen for firebase auth state
		const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
			// if not logged in then go to login page
			if (!currentUser) {
				router.push("/login");
				return;
			}

			// fetch logs from backend (with token)
			const response = await authFetch(currentUser, "/api/access-logs");

			// if forbidden, probably vault locked
			if (!response.ok) {
				router.push("/vault-access");
				return;
			}

			const data = await response.json();

			// store data locally
			setUser(currentUser);
			setLogs(data.logs || []);
			setLoading(false); // done loading
		});

		// cleanup listener
		return () => unsubscribe();
	}, [router]);

	return {
		user,
		logs,
		loading,
	};
}
