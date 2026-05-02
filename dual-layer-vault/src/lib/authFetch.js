export async function authFetch(user, url, options = {}) {
	if (!user) {
		throw new Error("User is required for authenticated request.");
	}

	const token = await user.getIdToken();

	return fetch(url, {
		...options,
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
			...(options.headers || {}),
		},
	});
}
