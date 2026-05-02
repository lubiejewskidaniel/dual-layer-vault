"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/auth";

export default function RegisterContent() {
	const router = useRouter();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	async function handleSubmit(e) {
		e.preventDefault();
		setError("");

		try {
			await registerUser(email, password);
			router.push("/setup-vault");
		} catch {
			setError("Registration failed. Check your email and password.");
		}
	}

	return (
		<main className="authPage">
			<form onSubmit={handleSubmit} className="authCard">
				<h1 className="authTitle">Create Account</h1>
				<p className="authSubtitle">Create your secure vault account.</p>

				{error && <p className="authMessage authError">{error}</p>}

				<div className="authFormGroup">
					<label className="authLabel">Email</label>
					<input
						className="authInput"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
				</div>

				<div className="authFormGroup">
					<label className="authLabel">Password</label>
					<input
						className="authInput"
						type="password"
						value={password}
						minLength="6"
						onChange={(e) => setPassword(e.target.value)}
						required
					/>
				</div>

				<button className="authButton">Create Account</button>

				<div className="authLinks">
					<Link href="/" className="authLinkSecondary">
						← Back to Home Page
					</Link>
				</div>
			</form>
		</main>
	);
}
