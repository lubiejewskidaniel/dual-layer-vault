import DashboardContent from "@/features/dashboard/DashboardContent";

// simple page wrapper for dashboard
// nothing special here, just loads main component
export const metadata = {
	title: "Dashboard",
};

export default function DashboardPage() {
	return <DashboardContent />; // render dashboard UI
}
