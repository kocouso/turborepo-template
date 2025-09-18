export const EMAIL = {
	INFO: "info@trialandmember.app",
	SUPPORT: "support@trialandmember.app",
	FEEDBACK: "feedback@trialandmember.app",
	NOREPLY: "no-reply@trialandmember.app",
} as const;

export type Email = (typeof EMAIL)[keyof typeof EMAIL];
