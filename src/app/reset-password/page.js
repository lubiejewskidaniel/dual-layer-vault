import ResetPasswordContent from "@/features/auth/ResetPasswordContent";

export const metadata = {
	title: "Reset Password",
};

export default function ResetPasswordPage() {
	// password reset flow handled inside component
	return <ResetPasswordContent />;
}
