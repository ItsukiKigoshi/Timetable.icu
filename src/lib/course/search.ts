// D1 limits LIKE patterns to 50 bytes; the surrounding '%' wildcards use 2.
export const MAX_COURSE_SEARCH_QUERY_BYTES = 48;

export function isCourseSearchQueryTooLong(query: string): boolean {
	return (
		new TextEncoder().encode(query).byteLength > MAX_COURSE_SEARCH_QUERY_BYTES
	);
}
