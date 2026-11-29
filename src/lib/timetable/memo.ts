export const getMemoRoomOverride = (memo?: string | null): string | null =>
	memo?.match(/[@＠]([^#\r\n]*)/)?.[1].trim() || null;

export const getMemoUnitsOverride = (memo?: string | null): number | null => {
	const value = memo?.match(/[＃#][ \t]*(\d+(?:\.\d*)?|\.\d+)/)?.[1];
	if (!value) return null;

	const units = Number(value);
	return Number.isFinite(units) ? units : null;
};
