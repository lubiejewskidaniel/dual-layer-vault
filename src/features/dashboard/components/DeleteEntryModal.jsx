import styles from "../dashboard.module.css";

export default function DeleteEntryModal({
	entry,
	onCancel,
	onConfirm,
	deleting,
}) {
	if (!entry) return null;

	return (
		<div
			className={styles.modalOverlay}
			role="dialog"
			aria-modal="true"
			aria-labelledby="delete-title"
		>
			<div className={styles.deleteModal}>
				<div className={styles.modalSignal}>
					<span></span>
				</div>

				<p className={styles.modalEyebrow}>Confirm deletion</p>

				<h2 id="delete-title">Delete this vault entry?</h2>

				<p className={styles.modalText}>
					You are about to permanently remove <strong>{entry.title}</strong>.
					This action cannot be undone.
				</p>

				<div className={styles.modalMeta}>
					<span>{entry.category}</span>
					<span>{entry.sensitivity}</span>
				</div>

				<div className={styles.modalActions}>
					<button
						type="button"
						className={styles.cancelButton}
						onClick={onCancel}
						disabled={deleting}
					>
						Cancel
					</button>

					<button
						type="button"
						className={styles.dangerButton}
						onClick={onConfirm}
						disabled={deleting}
					>
						{deleting ? "Deleting..." : "Delete entry"}
					</button>
				</div>
			</div>
		</div>
	);
}
