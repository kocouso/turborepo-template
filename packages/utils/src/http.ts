import {APIOptions} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const API = {
	request(endpoint: string, options: APIOptions) {
		const {body, headers: headerOptions, params, ...rest} = options;
		const headers = {
			"Content-Type": "application/json",
			...headerOptions,
		};
		const searchParams = new URLSearchParams({...params}).toString();

		return fetch(
			endpoint.startsWith("/")
				? `${API_URL}${endpoint}${searchParams}`
				: `${endpoint}${searchParams}`,
			{
				body:
					headers["Content-Type"] === "application/x-www-form-urlencoded"
						? body
						: JSON.stringify(body),
				headers,
				...rest,
			},
		);
	},
	get(endpoint: string, options?: APIOptions) {
		return this.request(endpoint, {method: "GET", ...options});
	},
	post(endpoint: string, options?: APIOptions) {
		return this.request(endpoint, {method: "POST", ...options});
	},
	patch(endpoint: string, options?: APIOptions) {
		return this.request(endpoint, {method: "PATCH", ...options});
	},
	delete(endpoint: string, options?: APIOptions) {
		return this.request(endpoint, {method: "DELETE", ...options});
	},
};
