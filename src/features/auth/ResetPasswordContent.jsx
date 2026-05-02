"use client";

import { useState } from "react";
import Link from "next/link";
import { resetPassword } from "@/lib/auth";

export default function ResetPasswordContent() {
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	async function handleReset(e) {
		e.preventDefault();

		setStatus("");
		setError("");
		setLoading(true);

		try {
			await resetPassword(email.trim());

			setStatus(
				"If an account exists for this email, a password reset link has been sent.",
			);
			setEmail("");
		} catch {
			setError("Unable to send reset email. Please check the email address.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<main className="authPage">
			<section className="authCard">
				<p className="authSmallText">Account recovery</p>

				<h1 className="authTitle">Reset your password</h1>

				<p className="authSubtitle">
					Enter the email address linked to your account. You will receive a
					secure password reset link.
				</p>

				<form onSubmit={handleReset}>
					<div className="authFormGroup">
						<label className="authLabel" htmlFor="email">
							Email address
						</label>

						<input
							className="authInput"
							id="email"
							type="email"
							placeholder="JohnSmith@example.com"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
					</div>

					<button type="submit" className="authButton" disabled={loading}>
						{loading ? "Sending..." : "Send reset link"}
					</button>
				</form>

				{status && <p className="authMessage authSuccess">{status}</p>}
				{error && <p className="authMessage authError">{error}</p>}

				<div className="authLinks">
					<Link href="/login" className="authLinkSecondary">
						← Back to Login
					</Link>
				</div>
			</section>
		</main>
	);
}
