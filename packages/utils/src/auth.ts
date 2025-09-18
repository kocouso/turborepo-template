/**
 * Sign in with resource
 * @param resource resource to sign in with
 */
export function signIn(resource: "google" | "microsoft" | "facebook") {
	"use client";
	const url = new URL(`/login/${resource}`, window.location.href);
	window.location.replace(url.href);
}
