export default function SetupVaultForm({
	user,
	standardPin,
	setStandardPin,
	protectedPin,
	setProtectedPin,
	standardPinHint,
	setStandardPinHint,
	error,
	onSubmit,
	onLogout,
}) {
	return (
		<main className="authPage">
			<form onSubmit={onSubmit} className="authCard">
				{/* first time vault setup form */}
				<h1 className="authTitle">Setup Vault</h1>

				{user?.email && (
					<p className="authSmallText">Signed in as {user.email}</p>
				)}

				<p className="authSubtitle">
					Please note that future PIN changes will only be available after
					accessing the vault using the standard PIN.
				</p>

				{error && <p className="authMessage authError">{error}</p>}

				<div className="authFormGroup">
					<label className="authLabel" htmlFor="standardPin">
						Standard PIN
					</label>
					<input
						id="standardPin"
						className="authInput"
						type="password"
						value={standardPin}
						onChange={(e) => setStandardPin(e.target.value)}
						required
					/>
				</div>

				<div className="authFormGroup">
					<label className="authLabel" htmlFor="standardPinHint">
						Standard PIN hint
					</label>
					<input
						id="standardPinHint"
						className="authInput"
						type="text"
						value={standardPinHint}
						onChange={(e) => setStandardPinHint(e.target.value)}
						placeholder="Example: old gym code"
						maxLength={60} // keep hint short and simple
						required
					/>
				</div>

				<p className="authSmallText">
					{/* small warning because hint should not leak the actual PIN */}
					Add a reminder that helps you remember your everyday vault PIN. Do not
					enter the PIN itself.
				</p>

				<div className="authFormGroup">
					<label className="authLabel" htmlFor="protectedPin">
						Protected PIN
					</label>
					<input
						id="protectedPin"
						className="authInput"
						type="password"
						value={protectedPin}
						onChange={(e) => setProtectedPin(e.target.value)}
						required
					/>
				</div>

				<button type="submit" className="authButton">
					Save Vault PINs
				</button>

				{/* fallback if user wants to leave setup */}
				<button
					type="button"
					className="authSecondaryButton"
					onClick={onLogout}
				>
					Logout
				</button>
			</form>
		</main>
	);
}
