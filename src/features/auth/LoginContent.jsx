"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/auth";

export default function LoginContent() {
	const router = useRouter();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	async function handleSubmit(e) {
		e.preventDefault();
		setError("");

		try {
			await loginUser(email, password);
			router.push("/vault-access");
		} catch {
			setError("Login failed. Check your details.");
		}
	}

	return (
		<main className="authPage">
			<form onSubmit={handleSubmit} className="authCard">
				<h1 className="authTitle">Login</h1>
				<p className="authSubtitle">Access your secure personal vault.</p>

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
						onChange={(e) => setPassword(e.target.value)}
						required
					/>
				</div>

				<button className="authButton">Login</button>

				<div className="authLinks">
					<Link href="/reset-password" className="authLink">
						Forgot password?
					</Link>

					<Link href="/" className="authLinkSecondary">
						← Back to Home Page
					</Link>
				</div>
			</form>
		</main>
	);
}
