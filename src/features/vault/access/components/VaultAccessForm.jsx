export default function VaultAccessForm({
	user,
	pin,
	setPin,
	error,
	standardPinHint,
	showHint,
	setShowHint,
	onSubmit,
	onLogout,
}) {
	return (
		<main className="authPage">
			<form onSubmit={onSubmit} className="authCard">
				{/* main unlock form for existing vault */}
				<p className="authSmallText">Secure vault</p>

				<h1 className="authTitle">Welcome back</h1>

				{user?.email && (
					<p className="authSmallText">Signed in as {user.email}</p>
				)}

				<p className="authSubtitle">Enter your vault PIN to continue.</p>

				{error && <p className="authMessage authError">{error}</p>}

				<div className="authFormGroup">
					<label className="authLabel" htmlFor="pin">
						Vault PIN
					</label>

					<input
						className="authInput"
						id="pin"
						type="password"
						value={pin}
						onChange={(e) => setPin(e.target.value)}
						required
						autoFocus // focus input straight away
					/>
				</div>

				<button type="submit" className="authButton">
					Unlock vault
				</button>

				{/* hint is optional, only show button if hint exists */}
				{standardPinHint && (
					<div style={{ marginTop: "16px", textAlign: "center" }}>
						<button
							type="button"
							className="authSecondaryButton"
							onClick={() => setShowHint((prev) => !prev)}
						>
							{showHint ? "Hide PIN hint" : "Show PIN hint"}
						</button>

						{showHint && (
							<p className="authSmallText" style={{ marginTop: "10px" }}>
								{/* only standard PIN hint, not actual PIN */}
								{standardPinHint}
							</p>
						)}
					</div>
				)}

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
