"use client";

import { useRouter } from "next/navigation";

import { useSetupVault } from "./hooks/useSetupVault";
import SetupVaultForm from "./components/SetupVaultForm";

// kind of wrapper between hook and UI form
export default function SetupVaultContent() {
	const router = useRouter();

	const setup = useSetupVault(router);

	function handleSubmit(e) {
		e.preventDefault(); // stop default form reload
		setup.setupVault(); // call logic from hook
	}

	return (
		<SetupVaultForm
			user={setup.user}
			standardPin={setup.standardPin}
			setStandardPin={setup.setStandardPin}
			protectedPin={setup.protectedPin}
			setProtectedPin={setup.setProtectedPin}
			standardPinHint={setup.standardPinHint}
			setStandardPinHint={setup.setStandardPinHint}
			error={setup.error}
			onSubmit={handleSubmit}
			onLogout={setup.logout} // allow user to exit setup
		/>
	);
}
