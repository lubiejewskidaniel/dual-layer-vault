import { ENTRY_CATEGORIES } from "@/constants/categories";
import styles from "../dashboard.module.css";

export default function DashboardFilters({
	accessMode,
	searchTerm,
	setSearchTerm,
	categoryFilter,
	setCategoryFilter,
	sensitivityFilter,
	setSensitivityFilter,
}) {
	return (
		<section className={styles.filters}>
			<input
				type="text"
				placeholder="Search entries..."
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
			/>

			<select
				value={categoryFilter}
				onChange={(e) => setCategoryFilter(e.target.value)}
			>
				<option value="all">All categories</option>
				{ENTRY_CATEGORIES.map((category) => (
					<option key={category} value={category}>
						{category}
					</option>
				))}
			</select>

			{accessMode === "protected" && (
				<select
					value={sensitivityFilter}
					onChange={(e) => setSensitivityFilter(e.target.value)}
				>
					<option value="all">All sensitivity levels</option>
					<option value="standard">Standard</option>
					<option value="protected">Protected</option>
				</select>
			)}
		</section>
	);
}
