import Link from "next/link";
import styles from "./page.module.css";

// simple landing page
export default function HomePage() {
	return (
		<main className={styles.container}>
			<section className={styles.card}>
				<h1>Dual-Layer Personal Vault</h1>
				<p>
					A research prototype demonstrating controlled disclosure through
					standard and protected vault access.
				</p>

				<div className={styles.actions}>
					{/* basic navigation, could style later maybe */}
					<Link href="/login">Login</Link>
					<Link href="/register">Register</Link>
				</div>
			</section>
		</main>
	);
}
