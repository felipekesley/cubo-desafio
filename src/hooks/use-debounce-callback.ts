import { useCallback, useEffect, useRef } from "react";

export function useDebounceCallback<Args extends unknown[]>(
	callback: (...args: Args) => void,
	delay: number,
) {
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const callbackRef = useRef(callback);
	callbackRef.current = callback;

	const debouncedFunction = useCallback(
		(...args: Args) => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
			}
			timeoutRef.current = setTimeout(() => {
				callbackRef.current(...args);
			}, delay);
		},
		[delay],
	);

	const cancel = useCallback(() => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
			timeoutRef.current = null;
		}
	}, []);

	// Clear
	useEffect(() => {
		return cancel;
	}, [cancel]);

	return [debouncedFunction, cancel] as const;
}
