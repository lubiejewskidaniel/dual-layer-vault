// tiny helper for logs makes type more readable
export function formatLogType(type) {
	// replace underscores with spaces (looks nicer in UI)
	return type?.replaceAll("_", " ") || "vault activity"; // fallback if somehow empty
}
