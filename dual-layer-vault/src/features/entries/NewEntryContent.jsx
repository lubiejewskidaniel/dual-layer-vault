"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

import EntryForm from "@/features/entries/components/EntryForm";
import { authFetch } from "@/lib/authFetch";
import { auth } from "@/lib/firebase";

import styles from "./newEntry.module.css";

export default function NewEntryContent() {
	const router = useRouter();

	const [user, setUser] = useState(null);
	const [accessMode, setAccessMode] = useState(null);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	const [title, setTitle] = useState("");
	const [category, setCategory] = useState("Personal Notes");
	const [content, setContent] = useState("");
	const [sensitivity, setSensitivity] = useState("standard");

	useEffect(() => {
		const unsub = onAuthStateChanged(auth, async (currentUser) => {
			if (!currentUser) {
				router.push("/login");
				return;
			}

			const response = await authFetch(currentUser, "/api/entries");

			if (!response.ok) {
				router.push("/vault-access");
				return;
			}

			const data = await response.json();

			setUser(currentUser);
			setAccessMode(data.mode);
		});

		return () => unsub();
	}, [router]);

	async function handleSubmit(e) {
		e.preventDefault();
		setError("");
		setSaving(true);

		try {
			if (!user) {
				setError("User session is not ready. Please try again.");
				return;
			}

			const finalSensitivity =
				accessMode === "standard" ? "standard" : sensitivity;

			const response = await authFetch(user, "/api/entries", {
				method: "POST",
				body: JSON.stringify({
					title,
					category,
					content,
					sensitivity: finalSensitivity,
				}),
			});

			const data = await response.json();

			if (!response.ok) {
				setError(data.error || "Could not add entry.");
				return;
			}

			router.push("/dashboard");
		} catch {
			setError("Could not add entry. Please try again.");
		} finally {
			setSaving(false);
		}
	}

	return (
		<main className={styles.container}>
			<section className={styles.form}>
				<h1>Add Entry</h1>

				<EntryForm
					title={title}
					setTitle={setTitle}
					category={category}
					setCategory={setCategory}
					content={content}
					setContent={setContent}
					sensitivity={sensitivity}
					setSensitivity={setSensitivity}
					accessMode={accessMode}
					error={error}
					saving={saving}
					submitLabel="Add Entry"
					savingLabel="Adding..."
					onSubmit={handleSubmit}
					onCancel={() => router.push("/dashboard")}
					styles={styles}
				/>
			</section>
		</main>
	);
}
