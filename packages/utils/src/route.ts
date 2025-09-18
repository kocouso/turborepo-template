import {useRouter, useSearchParams} from "next/navigation";
import {useEffect, useState} from "react";

/**
 * Update a search parameter on client components
 * @param key key of search parameter
 * @param value value of search parameter
 * @returns URL interface
 */
export function updateSearchParam(key: string, value: string | null) {
	const url = new URL(window.location.href);
	if (value) url.searchParams.set(key, value);
	else url.searchParams.delete(key);
	return url.pathname + url.search;
}

/**
 * State management in search params
 * @param searchParam Key in search params to update
 * @returns [state, useState]
 */
export function useSearchParamState<TString = string>(searchParam: string) {
	const param = useSearchParams().get(searchParam) as TString | null;
	const router = useRouter();
	const [state, setState] = useState(param);

	useEffect(() => {
		router.push(updateSearchParam(searchParam, state as string | null));
	}, [state]);

	useEffect(() => {
		setState(param);
	}, [param]);

	return [state, setState] as const;
}
