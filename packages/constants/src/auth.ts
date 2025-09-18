export const OAUTH_PROVIDERS = {
	GOOGLE: "google",
	MICROSOFT: "microsoft",
	FACEBOOK: "facebook",
} as const;

export const oauthProviders = Object.values(OAUTH_PROVIDERS);

export type AuthProvider =
	(typeof OAUTH_PROVIDERS)[keyof typeof OAUTH_PROVIDERS];
