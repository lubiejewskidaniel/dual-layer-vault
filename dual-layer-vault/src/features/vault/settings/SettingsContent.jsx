"use client";

import { useRouter } from "next/navigation";

import { useVaultSettings } from "./hooks/useVaultSettings";
import SettingsForm from "./components/SettingsForm";
import SettingsLoading from "./components/SettingsLoading";

// container for settings page handles logic, passes data to form and so on
export default function SettingsContent() {
	const router = useRouter();

	const settings = useVaultSettings(router);

	function handleSubmit(e) {
		e.preventDefault(); // stop page reload
		settings.updateSettings(); // call update from hook
	}

	// show loading screen until data is ready
	if (settings.loading) {
		return <SettingsLoading />;
	}

	return (
		<SettingsForm
			user={settings.user}
			saving={settings.saving}
			error={settings.error}
			success={settings.success}
			currentStandardPin={settings.currentStandardPin}
			setCurrentStandardPin={settings.setCurrentStandardPin}
			newStandardPin={settings.newStandardPin}
			setNewStandardPin={settings.setNewStandardPin}
			newProtectedPin={settings.newProtectedPin}
			setNewProtectedPin={settings.setNewProtectedPin}
			standardPinHint={settings.standardPinHint}
			setStandardPinHint={settings.setStandardPinHint}
			onSubmit={handleSubmit}
			onBack={() => router.push("/dashboard")} // go back to dashboard
		/>
	);
}
