import {Google, MicrosoftEntraId, Facebook} from "arctic";

const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID ?? "";
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET ?? "";
const MICROSOFT_TENANT = process.env.MICROSOFT_TENANT ?? "";
const MICROSOFT_CLIENT_ID = process.env.MICROSOFT_CLIENT_ID ?? "";
const MICROSOFT_CLIENT_SECRET = process.env.MICROSOFT_CLIENT_SECRET ?? "";
const FACEBOOK_CLIENT_ID = process.env.FACEBOOK_CLIENT_ID ?? "";
const FACEBOOK_CLIENT_SECRET = process.env.FACEBOOK_CLIENT_SECRET ?? "";

export const google = new Google(
	GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET,
	`${NEXT_PUBLIC_API_URL}/v1/auth/login/google/callback`,
);

export const microsoft = new MicrosoftEntraId(
	MICROSOFT_TENANT,
	MICROSOFT_CLIENT_ID,
	MICROSOFT_CLIENT_SECRET,
	`${NEXT_PUBLIC_API_URL}/v1/auth/login/microsoft/callback`,
);

export const facebook = new Facebook(
	FACEBOOK_CLIENT_ID,
	FACEBOOK_CLIENT_SECRET,
	`${NEXT_PUBLIC_API_URL}/v1/auth/login/facebook/callback`,
);

export {generateCodeVerifier, generateState, decodeIdToken} from "arctic";
