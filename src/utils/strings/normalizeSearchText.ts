/**
 * Lowercase text without accents/diacritics, to compare user searches ("salud" finds "Salúd").
 * @example normalizeSearchText("Nómina ") // "nomina"
 */
export const normalizeSearchText = (value: string): string =>
	value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.trim();
