"use client";

import { useEffect, useRef } from "react";

type InfiniteScrollTriggerProps = {
	onIntersect: () => void;
	isLoading: boolean;
	hasNextPage: boolean;
};

export function InfiniteScrollTrigger({
	onIntersect,
	isLoading,
	hasNextPage,
}: InfiniteScrollTriggerProps) {
	const triggerRef = useRef<HTMLDivElement>(null);
	const stateRef = useRef({ hasNextPage, isLoading, onIntersect });

	// Atualiza refencias passivamente sempre que mudarem
	useEffect(() => {
		stateRef.current = { hasNextPage, isLoading, onIntersect };
	}, [hasNextPage, isLoading, onIntersect]);

	useEffect(() => {
		const element = triggerRef.current;
		if (!element) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const [entry] = entries;
				const { hasNextPage: _hasNextPage, isLoading: _isLoading, onIntersect: _onIntersect } = stateRef.current;
				
				if (entry.isIntersecting && _hasNextPage && !_isLoading) {
					_onIntersect();
				}
			},
			{ threshold: 0.1, rootMargin: "100px" },
		);

		observer.observe(element);
		return () => observer.disconnect();
	}, [hasNextPage]);

	if (!hasNextPage) return null;

	return (
		<div ref={triggerRef} className="flex justify-center py-8" aria-hidden="true">
			{isLoading && (
				<div className="size-8 animate-spin rounded-full border-2 border-yellow-400 border-t-transparent" />
			)}
		</div>
	);
}
