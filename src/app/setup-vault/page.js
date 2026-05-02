import SetupVaultContent from "@/features/vault/setup/SetupVaultContent";

export const metadata = {
	title: "Setup Vault",
};

// first-time setup page for vault
export default function SetupVaultPage() {
	// component handles whole setup flow
	return <SetupVaultContent />;
}
