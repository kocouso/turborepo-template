const isDev = process.env.NODE_ENV === "development";

export const URLS = {
	HOME_URL: isDev ? "http://localhost:3000" : "https://trialandmember.com",
} as const;
