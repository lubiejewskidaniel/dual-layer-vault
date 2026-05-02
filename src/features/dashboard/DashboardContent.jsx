"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useDashboardEntries } from "./hooks/useDashboardEntries";
import { useEntryFilters } from "./hooks/useEntryFilters";
import { useInactivityTimeout } from "./hooks/useInactivityTimeout";

import DashboardHeader from "./components/DashboardHeader";
import DashboardFilters from "./components/DashboardFilters";
import DashboardSummary from "./components/DashboardSummary";
import DeleteEntryModal from "./components/DeleteEntryModal";
import EntryCard from "./components/EntryCard";
import TimeoutWarning from "./components/TimeoutWarning";

import styles from "./dashboard.module.css";

// main dashboard page logic (bit of everything here: state, filters, actions)
export default function DashboardContent() {
	const router = useRouter();

	const [entryToDelete, setEntryToDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);

	// handles inactivity auto lock (nice security feature)
	const { showTimeoutWarning, secondsLeft } = useInactivityTimeout();

	// fetching entries + basic actions
	const { accessMode, entries, loading, deleteEntry, logout } =
		useDashboardEntries(router);

	// filtering logic separated into custom hook (cleaner this way)
	const {
		searchTerm,
		setSearchTerm,
		categoryFilter,
		setCategoryFilter,
		sensitivityFilter,
		setSensitivityFilter,
		filteredEntries,
	} = useEntryFilters(entries);

	useEffect(() => {
		if (!entryToDelete) return;

		// close modal on ESC (small UX improvement)
		function handleEscape(e) {
			if (e.key === "Escape") {
				setEntryToDelete(null);
			}
		}

		window.addEventListener("keydown", handleEscape);

		return () => window.removeEventListener("keydown", handleEscape);
	}, [entryToDelete]);

	function handleDelete(entry) {
		// store entry that user wants to delete
		setEntryToDelete(entry);
	}

	async function confirmDelete() {
		if (!entryToDelete) return;

		try {
			setDeleting(true); // disable button while deleting
			await deleteEntry(entryToDelete.id);
			setEntryToDelete(null);
		} finally {
			// always reset state even if something fails
			setDeleting(false);
		}
	}

	return (
		<main className={styles.page}>
			<div className={styles.container}>
				{/* timeout warning overlay */}
				{showTimeoutWarning && <TimeoutWarning secondsLeft={secondsLeft} />}

				<DeleteEntryModal
					entry={entryToDelete}
					onCancel={() => setEntryToDelete(null)}
					onConfirm={confirmDelete}
					deleting={deleting}
				/>

				<DashboardHeader accessMode={accessMode} onLogout={logout} />

				<DashboardFilters
					accessMode={accessMode}
					searchTerm={searchTerm}
					setSearchTerm={setSearchTerm}
					categoryFilter={categoryFilter}
					setCategoryFilter={setCategoryFilter}
					sensitivityFilter={sensitivityFilter}
					setSensitivityFilter={setSensitivityFilter}
				/>

				<DashboardSummary
					accessMode={accessMode}
					entriesCount={filteredEntries.length}
				/>

				{loading && <p className={styles.loading}>Loading...</p>}

				{!loading && filteredEntries.length === 0 && (
					<section className={styles.empty}>
						<p>
							No entries found. Try changing your filters or add a new entry.
						</p>
					</section>
				)}

				<section className={styles.grid}>
					{/* render cards only when data ready */}
					{!loading &&
						filteredEntries.map((entry) => (
							<EntryCard
								key={entry.id}
								entry={entry}
								accessMode={accessMode}
								onDelete={handleDelete}
							/>
						))}
				</section>
			</div>
		</main>
	);
}
