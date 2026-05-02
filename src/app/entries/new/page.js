import NewEntryContent from "@/features/entries/NewEntryContent";

// page for creating new entry (pretty straightforward)
export const metadata = {
	title: "Add Entry",
};

export default function NewEntryPage() {
	// nothing fancy, component handles the form
	return <NewEntryContent />;
}
