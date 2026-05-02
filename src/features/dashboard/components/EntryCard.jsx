import Link from "next/link";
import styles from "../dashboard.module.css";

export default function EntryCard({ entry, accessMode, onDelete }) {
	return (
		<article className={styles.card}>
			<h2>{entry.title}</h2>
			<p className={styles.category}>{entry.category}</p>
			<p>{entry.content}</p>

			{accessMode === "protected" && (
				<span className={styles.badge}>{entry.sensitivity}</span>
			)}

			<div className={styles.cardActions}>
				<Link href={`/entries/${entry.id}`}>View / Edit</Link>
				<button onClick={() => onDelete(entry)}>Delete</button>
			</div>
		</article>
	);
}
