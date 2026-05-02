import styles from "../dashboard.module.css";

export default function TimeoutWarning({ secondsLeft }) {
	return (
		<div className={styles.timeoutWarning}>
			<strong>Session expiring soon</strong>
			<span>
				You will be redirected in {secondsLeft} seconds due to inactivity.
			</span>
		</div>
	);
}
