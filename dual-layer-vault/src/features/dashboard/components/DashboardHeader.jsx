import Link from "next/link";
import styles from "../dashboard.module.css";

export default function DashboardHeader({ accessMode, onLogout }) {
	return (
		<header className={styles.header}>
			<div>
				<h1>
					{accessMode === "protected"
						? "Protected Vault Access"
						: "Personal Vault"}
				</h1>
				<p>Manage your personal vault entries.</p>
			</div>

			<div className={styles.actions}>
				<Link href="/entries/new">Add Entry</Link>

				{accessMode === "protected" && (
					<Link href="/access-logs">Access Logs</Link>
				)}

				{accessMode === "standard" && <Link href="/settings">Settings</Link>}

				<button onClick={onLogout}>Logout</button>
			</div>
		</header>
	);
}
