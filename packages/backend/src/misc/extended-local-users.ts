export const extendedLocalUsers: ReadonlySet<string> = new Set([
	'@kussy_tessy@seiran.org',
]);

export function isExtendedLocalUser(user: {
	username: string;
	host: string | null;
}): boolean {
	return user.host === null ||
		extendedLocalUsers.has(`@${user.username.toLowerCase()}@${user.host.toLowerCase()}`);
}