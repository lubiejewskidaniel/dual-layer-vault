import EntryDetailsContent from "@/features/entries/EntryDetailsContent";

// page for viewing/editing single entry
export const metadata = {
	title: "Edit Entry",
};

export default function EntryDetailsPage() {
	// just passing control to main component
	return <EntryDetailsContent />;
}
