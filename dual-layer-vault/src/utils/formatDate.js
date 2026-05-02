// quick helper to format dates from firestore / strings
export function formatDate(value) {
	// if nothing passed just show placeholder
	if (!value) return "Processing timestamp...";

	// when it's already a string date
	if (typeof value === "string") {
		return new Date(value).toLocaleString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	}

	// firestore timestamp case (has toDate function)
	if (value?.toDate) {
		return value.toDate().toLocaleString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	}

	// fallback if something weird comes in
	return "Processing timestamp...";
}
