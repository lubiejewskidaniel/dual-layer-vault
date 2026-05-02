import { useMemo, useState } from "react";
import { filterEntries } from "../utils/filterEntries";

export function useEntryFilters(entries) {
	const [searchTerm, setSearchTerm] = useState("");
	const [categoryFilter, setCategoryFilter] = useState("all");
	const [sensitivityFilter, setSensitivityFilter] = useState("all");

	const filteredEntries = useMemo(() => {
		return filterEntries(
			entries,
			searchTerm,
			categoryFilter,
			sensitivityFilter,
		);
	}, [entries, searchTerm, categoryFilter, sensitivityFilter]);

	return {
		searchTerm,
		setSearchTerm,
		categoryFilter,
		setCategoryFilter,
		sensitivityFilter,
		setSensitivityFilter,
		filteredEntries,
	};
}
