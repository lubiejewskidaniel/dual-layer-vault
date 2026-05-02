import styles from "../accessLogs.module.css";

// header section for access logs page
export default function AccessLogsHeader({ onBack }) {
	return (
		<header className={styles.header}>
			<div>
				{/* small label above main title */}
				<p className={styles.eyebrow}>Security history</p>

				<h1>Access Logs</h1>

				<p>
					{/* short description, could maybe expand later */}
					Review recent vault activity linked to your account.
				</p>
			</div>

			<button
				type="button"
				className={styles.backButton}
				onClick={onBack} // navigate back to dashboard
			>
				← Back to dashboard
			</button>
		</header>
	);
}
