/**
 * Convert Unix timestamp to relative time string
 * @param createdUtc - Unix timestamp in seconds (e.g., Reddit's created_utc)
 * @returns Relative time string (e.g., "1 hour ago", "5 minutes ago")
 */
export function formatRelativeTime(createdUtc: number): string {
	const now = Date.now();
	const timestamp = createdUtc * 1000; // Convert seconds to milliseconds
	const diffMs = now - timestamp;

	// Time units in milliseconds
	const minute = 60 * 1000;
	const hour = 60 * minute;
	const day = 24 * hour;
	const week = 7 * day;
	const month = 30 * day;
	const year = 365 * day;

	// Calculate time differences
	const minutes = Math.floor(diffMs / minute);
	const hours = Math.floor(diffMs / hour);
	const days = Math.floor(diffMs / day);
	const weeks = Math.floor(diffMs / week);
	const months = Math.floor(diffMs / month);
	const years = Math.floor(diffMs / year);

	// Return appropriate string based on time difference
	if (years > 0) {
		return years === 1 ? "1 year ago" : `${years} years ago`;
	}
	if (months > 0) {
		return months === 1 ? "1 month ago" : `${months} months ago`;
	}
	if (weeks > 0) {
		return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
	}
	if (days > 0) {
		return days === 1 ? "1 day ago" : `${days} days ago`;
	}
	if (hours > 0) {
		return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
	}
	if (minutes > 0) {
		return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`;
	}

	return "just now";
}
