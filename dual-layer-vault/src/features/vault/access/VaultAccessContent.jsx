"use client";

import { useRouter } from "next/navigation";

import { useVaultAccess } from "./hooks/useVaultAccess";
import VaultAccessForm from "./components/VaultAccessForm";
import VaultAccessLoading from "./components/VaultAccessLoading";

// acts as middle layer between hook my logic and form - UI
export default function VaultAccessContent() {
	const router = useRouter();

	const access = useVaultAccess(router);

	function handleSubmit(e) {
		e.preventDefault(); // prevent page reload
		access.unlockVault(); // try to unlock vault
	}

	// show loading screen while checking auth or  vault status
	if (access.loading) {
		return <VaultAccessLoading />;
	}

	return (
		<VaultAccessForm
			user={access.user}
			pin={access.pin}
			setPin={access.setPin}
			error={access.error}
			standardPinHint={access.standardPinHint}
			showHint={access.showHint}
			setShowHint={access.setShowHint}
			onSubmit={handleSubmit}
			onLogout={access.logout} // allow user to exit anytime
		/>
	);
}
