import { useEffect, useState } from "react";

export function useInactivityTimeout() {
	const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);
	const [secondsLeft, setSecondsLeft] = useState(30);

	useEffect(() => {
		let logoutTimeout;
		let warningTimeout;
		let countdownInterval;

		function clearTimers() {
			clearTimeout(logoutTimeout);
			clearTimeout(warningTimeout);
			clearInterval(countdownInterval);
		}

		function startCountdown() {
			setShowTimeoutWarning(true);
			setSecondsLeft(30);

			countdownInterval = setInterval(() => {
				setSecondsLeft((prev) => {
					if (prev <= 1) {
						clearInterval(countdownInterval);
						return 0;
					}

					return prev - 1;
				});
			}, 1000);
		}

		function resetTimer() {
			clearTimers();
			setShowTimeoutWarning(false);
			setSecondsLeft(30);

			warningTimeout = setTimeout(startCountdown, 2.5 * 60 * 1000);

			logoutTimeout = setTimeout(
				() => {
					sessionStorage.removeItem("accessMode");
					sessionStorage.setItem("sessionExpired", "true");
					window.location.href = "/vault-access";
				},
				3 * 60 * 1000,
			);
		}

		window.addEventListener("mousemove", resetTimer);
		window.addEventListener("keydown", resetTimer);
		window.addEventListener("click", resetTimer);
		window.addEventListener("scroll", resetTimer);

		resetTimer();

		return () => {
			clearTimers();
			window.removeEventListener("mousemove", resetTimer);
			window.removeEventListener("keydown", resetTimer);
			window.removeEventListener("click", resetTimer);
			window.removeEventListener("scroll", resetTimer);
		};
	}, []);

	return {
		showTimeoutWarning,
		secondsLeft,
	};
}
