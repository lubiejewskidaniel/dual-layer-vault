"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

import EntryForm from "@/features/entries/components/EntryForm";
import { authFetch } from "@/lib/authFetch";
import { auth } from "@/lib/firebase";

import styles from "./entryDetails.module.css";

export default function EntryDetailsContent() {
	const { id } = useParams();
	const router = useRouter();

	const [user, setUser] = useState(null);
	const [accessMode, setAccessMode] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	const [title, setTitle] = useState("");
	const [category, setCategory] = useState("");
	const [content, setContent] = useState("");
	const [sensitivity, setSensitivity] = useState("standard");

	useEffect(() => {
		const unsub = onAuthStateChanged(auth, async (currentUser) => {
			if (!currentUser) {
				router.push("/login");
				return;
			}

			const response = await authFetch(currentUser, `/api/entries/${id}`);

			if (!response.ok) {
				router.push("/dashboard");
				return;
			}

			const data = await response.json();
			const entry = data.entry;

			setUser(currentUser);
			setAccessMode(data.mode);
			setTitle(entry.title);
			setCategory(entry.category);
			setContent(entry.content);
			setSensitivity(entry.sensitivity);
			setLoading(false);
		});

		return () => unsub();
	}, [id, router]);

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

			const response = await authFetch(user, `/api/entries/${id}`, {
				method: "PUT",
				body: JSON.stringify({
					title,
					category,
					content,
					sensitivity: finalSensitivity,
				}),
			});

			const data = await response.json();

			if (!response.ok) {
				setError(data.error || "Could not update entry.");
				return;
			}

			router.push("/dashboard");
		} catch {
			setError("Could not update entry. Please try again.");
		} finally {
			setSaving(false);
		}
	}

	if (loading) return <p className={styles.loading}>Loading...</p>;

	return (
		<main className={styles.container}>
			<section className={styles.form}>
				<h1>Edit Entry</h1>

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
					submitLabel="Save Changes"
					savingLabel="Saving..."
					onSubmit={handleSubmit}
					onCancel={() => router.push("/dashboard")}
					styles={styles}
				/>
			</section>
		</main>
	);
}
