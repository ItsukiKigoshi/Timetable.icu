export const limitPerPage = 20; // 検索画面における1ページあたりの件数

const SUPPORT_FORM_URL =
	"https://docs.google.com/forms/d/e/1FAIpQLSe_76F-MOJhkuG0346otCkCn3KlSqTTHXulhTNGNozNRXUqdg/viewform";

export const getSupportFormUrl = (pageUrl: string) =>
	`${SUPPORT_FORM_URL}?usp=pp_url&entry.1846364970=${encodeURIComponent(pageUrl)}`;

export const SWATCHES = [
	"#15aabf",
	"#40c057",
	"#fab005",
	"#fa5252",
	"#be4bdb",
	"#868e96",
];
