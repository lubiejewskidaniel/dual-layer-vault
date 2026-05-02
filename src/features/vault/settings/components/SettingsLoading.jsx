// loading screen while fetching settings data
export default function SettingsLoading() {
	return (
		<main className="authPage">
			<section className="authCard">
				<h1 className="authTitle">Loading settings...</h1>

				<p className="authSubtitle">
					{/* just a small message so it doesn't feel stuck */}
					Please wait while your vault settings are prepared.
				</p>
			</section>
		</main>
	);
}
