import AccessLogsContent from "@/features/vault/logs/AccessLogsContent";

// page metadata (just title for now, maybe add more later)
export const metadata = {
	title: "Access Logs",
};

export default function AccessLogsPage() {
	// this just renders the main logs component
	// pretty simple page, nothing fancy here
	return <AccessLogsContent />;
}
