import LoginContent from "@/features/auth/LoginContent";

export const metadata = {
	title: "Login",
};

// login page entry point
export default function LoginPage() {
	// main auth UI is inside this component
	return <LoginContent />;
}
