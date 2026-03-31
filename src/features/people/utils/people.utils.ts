export function extractIdFromUrl(url: string): string {
	const parts = url.replace(/\/$/, "").split("/");
	return parts[parts.length - 1];
}
