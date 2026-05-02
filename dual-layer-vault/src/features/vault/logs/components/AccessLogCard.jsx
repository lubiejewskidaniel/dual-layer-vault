import { formatDate } from "@/utils/formatDate";
import { formatLogType } from "@/utils/formatLogType";

import styles from "../accessLogs.module.css";

// card component for single log entry
export default function AccessLogCard({ log }) {
	return (
		<article
			// add red style if it's failed action
			className={`${styles.card} ${
				log.type === "failed_pin" ? styles.failed : ""
			}`}
		>
			<div className={styles.cardTop}>
				<span className={styles.logType}>
					{/* make type more readable */}
					{formatLogType(log.type)}
				</span>
				<span className={styles.dot}></span> {/* just visual indicator */}
			</div>

			{/* main message */}
			<h2>{log.details?.message || "Vault activity recorded."}</h2>

			<p className={styles.date}>
				{/* format timestamp nicely */}
				{formatDate(log.createdAt)}
			</p>

			{/* show extra info only if exists */}
			{log.details?.entryTitle && (
				<div className={styles.meta}>
					<p>
						<strong>Entry:</strong> {log.details.entryTitle}
					</p>
					<p>
						<strong>Category:</strong> {log.details.entryCategory}
					</p>
					<p>
						<strong>Sensitivity:</strong> {log.details.entrySensitivity}
					</p>
				</div>
			)}
		</article>
	);
}
