import VaultAccessContent from "@/features/vault/access/VaultAccessContent";

// page where user enters PIN to unlock vault
export const metadata = {
	title: "Vault Access",
};

export default function VaultAccessPage() {
	return <VaultAccessContent />; // main logic lives there
}
