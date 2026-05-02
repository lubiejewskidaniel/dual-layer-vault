export function filterEntries(
	entries,
	searchTerm,
	categoryFilter,
	sensitivityFilter,
) {
	return entries.filter((entry) => {
		const searchValue = searchTerm.toLowerCase();

		const matchesSearch =
			entry.title.toLowerCase().includes(searchValue) ||
			entry.content.toLowerCase().includes(searchValue) ||
			entry.category.toLowerCase().includes(searchValue);

		const matchesCategory =
			categoryFilter === "all" || entry.category === categoryFilter;

		const matchesSensitivity =
			sensitivityFilter === "all" || entry.sensitivity === sensitivityFilter;

		return matchesSearch && matchesCategory && matchesSensitivity;
	});
}
