export default function SettingsForm({
	user,
	saving,
	error,
	success,
	currentStandardPin,
	setCurrentStandardPin,
	newStandardPin,
	setNewStandardPin,
	newProtectedPin,
	setNewProtectedPin,
	standardPinHint,
	setStandardPinHint,
	onSubmit,
	onBack,
}) {
	return (
		<main className="authPage">
			<section className="authCard">
				{/* settings form for changing both vault PINs */}
				<p className="authSmallText">Vault settings</p>

				<h1 className="authTitle">Reset Vault PINs</h1>

				{user?.email && (
					<p className="authSmallText">Signed in as {user.email}</p>
				)}

				<p className="authSubtitle">
					PINs cannot be recovered. You can only replace them after confirming
					your current standard vault PIN.
				</p>

				{/* feedback messages from submit */}
				{error && <p className="authMessage authError">{error}</p>}
				{success && <p className="authMessage authSuccess">{success}</p>}

				<form onSubmit={onSubmit}>
					<div className="authFormGroup">
						<label className="authLabel" htmlFor="currentStandardPin">
							Current standard PIN
						</label>
						<input
							className="authInput"
							id="currentStandardPin"
							type="password"
							value={currentStandardPin}
							onChange={(e) => setCurrentStandardPin(e.target.value)}
							required
						/>
					</div>

					<div className="authFormGroup">
						<label className="authLabel" htmlFor="newStandardPin">
							New standard PIN
						</label>
						<input
							className="authInput"
							id="newStandardPin"
							type="password"
							value={newStandardPin}
							onChange={(e) => setNewStandardPin(e.target.value)}
							required
						/>
					</div>

					<div className="authFormGroup">
						<label className="authLabel" htmlFor="standardPinHint">
							Standard PIN hint
						</label>
						<input
							className="authInput"
							id="standardPinHint"
							type="text"
							value={standardPinHint}
							onChange={(e) => setStandardPinHint(e.target.value)}
							maxLength={60} // keep hint short
							required
						/>
					</div>

					<p className="authSmallText">
						{/* reminder because hint should not expose real PIN */}
						Use a reminder only. Do not type the PIN itself.
					</p>

					<div className="authFormGroup">
						<label className="authLabel" htmlFor="newProtectedPin">
							New protected PIN
						</label>
						<input
							className="authInput"
							id="newProtectedPin"
							type="password"
							value={newProtectedPin}
							onChange={(e) => setNewProtectedPin(e.target.value)}
							required
						/>
					</div>

					<button type="submit" className="authButton" disabled={saving}>
						{saving ? "Updating..." : "Update PINs"}
					</button>

					<button
						type="button"
						className="authSecondaryButton"
						onClick={onBack}
					>
						← Back to Dashboard
					</button>
				</form>
			</section>
		</main>
	);
}
