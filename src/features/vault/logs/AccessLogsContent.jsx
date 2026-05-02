"use client";

import { useRouter } from "next/navigation";

import { useAccessLogs } from "./hooks/useAccessLogs";
import AccessLogsHeader from "./components/AccessLogsHeader";
import AccessLogCard from "./components/AccessLogCard";

import styles from "./accessLogs.module.css";

// page for showing user security history (logs)
export default function AccessLogsContent() {
	const router = useRouter();

	const { user, logs, loading } = useAccessLogs(router);

	return (
		<main className={styles.page}>
			<div className={styles.container}>
				<AccessLogsHeader onBack={() => router.push("/dashboard")} />

				{/* show user email if available */}
				{user?.email && (
					<p className={styles.signedInText}>Signed in as {user.email}</p>
				)}

				{loading && <p className={styles.loading}>Loading logs...</p>}

				{/* no logs case */}
				{!loading && logs.length === 0 && (
					<section className={styles.empty}>
						<p>No access logs have been recorded yet.</p>
					</section>
				)}

				<section className={styles.grid}>
					{/* render each log as card */}
					{!loading &&
						logs.map((log) => <AccessLogCard key={log.id} log={log} />)}
				</section>
			</div>
		</main>
	);
}
