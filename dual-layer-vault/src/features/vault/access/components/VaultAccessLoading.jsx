// loading screen before vault access is ready
export default function VaultAccessLoading() {
	return (
		<main className="authPage">
			<section className="authCard">
				<h1 className="authTitle">Loading vault...</h1>

				<p className="authSubtitle">
					{/* just a friendly message while data loads again  */}
					Please wait while your secure area is prepared.
				</p>
			</section>
		</main>
	);
}
