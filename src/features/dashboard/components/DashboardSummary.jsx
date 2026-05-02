import styles from "../dashboard.module.css";

export default function DashboardSummary({ accessMode, entriesCount }) {
	return (
		<section className={styles.summaryGrid}>
			{accessMode === "protected" && (
				<article className={styles.summaryCard}>
					<span className={styles.summaryIcon}>🔒</span>
					<div>
						<p>Access Mode</p>
						<strong>Protected</strong>
						<small>Full vault access</small>
					</div>
				</article>
			)}

			<article className={styles.summaryCard}>
				<span className={styles.summaryIcon}>📁</span>
				<div>
					<p>Entries</p>
					<strong>{entriesCount}</strong>
					<small>matching current filters</small>
				</div>
			</article>

			{accessMode === "protected" && (
				<article className={styles.summaryCard}>
					<span className={styles.summaryIcon}>🛡️</span>
					<div>
						<p>Protected Features</p>
						<strong>Enabled</strong>
						<small>Server-side access enforced</small>
					</div>
				</article>
			)}

			<article className={styles.summaryCard}>
				<span className={styles.summaryIcon}>⏱️</span>
				<div>
					<p>Session Timeout</p>
					<strong>03:00</strong>
					<small>Auto-lock enabled 3 min. inactivity</small>
				</div>
			</article>

			<article className={styles.summaryCard}>
				<span className={styles.summaryIcon}>📜</span>
				<div>
					<p>Audit Logs</p>
					<strong>
						{accessMode === "protected" ? "Available" : "Enabled"}
					</strong>
					<small>
						{accessMode === "protected"
							? "Review activity"
							: "Activity tracking"}
					</small>
				</div>
			</article>
		</section>
	);
}
