import { ENTRY_CATEGORIES } from "@/constants/categories";

// reusable form for both create + edit (trying not to duplicate code)
export default function EntryForm({
	title,
	setTitle,
	category,
	setCategory,
	content,
	setContent,
	sensitivity,
	setSensitivity,
	accessMode,
	error,
	saving,
	submitLabel,
	savingLabel,
	onSubmit,
	onCancel,
	styles,
}) {
	return (
		<form onSubmit={onSubmit} className={styles.form}>
			{/* show error only if something went wrong */}
			{error && <p className={styles.error}>{error}</p>}

			<label>Title</label>
			<input
				value={title}
				onChange={(e) => setTitle(e.target.value)} // update parent state
				required
			/>

			<label>Category</label>
			<select value={category} onChange={(e) => setCategory(e.target.value)}>
				{/* mapping categories from constants file */}
				{ENTRY_CATEGORIES.map((categoryOption) => (
					<option key={categoryOption}>{categoryOption}</option>
				))}
			</select>

			<label>Content</label>
			<textarea
				value={content}
				onChange={(e) => setContent(e.target.value)}
				required
			/>

			{/* only visible in protected mode */}
			{accessMode === "protected" && (
				<>
					<label>Sensitivity</label>
					<select
						value={sensitivity}
						onChange={(e) => setSensitivity(e.target.value)}
					>
						<option value="standard">Standard</option>
						<option value="protected">Protected</option>
					</select>

					<p className={styles.helpText}>
						{/* small note for user, maybe improve wording later */}
						Protected entries are only accessible in full protected vault access
						mode.
					</p>
				</>
			)}

			{/* button changes label depending on saving state */}
			<button type="submit" disabled={saving}>
				{saving ? savingLabel : submitLabel}
			</button>

			{/* navigation back */}
			<button
				type="button"
				className={styles.secondaryButton}
				onClick={onCancel}
			>
				← Back to Dashboard
			</button>
		</form>
	);
}
