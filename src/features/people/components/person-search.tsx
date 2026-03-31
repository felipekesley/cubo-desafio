"use client";

import { useDebounceCallback } from "@/hooks/use-debounce-callback";
import { useCallback, useState } from "react";

type PersonSearchProps = {
	onSearch: (value: string) => void;
	defaultValue?: string;
	debounceMs?: number;
};

export function PersonSearch({ onSearch, defaultValue = "", debounceMs = 400 }: PersonSearchProps) {
	const [inputValue, setInputValue] = useState(defaultValue);

	const [debouncedSearch, cancelDebounce] = useDebounceCallback((value: string) => {
		onSearch(value.trim());
	}, debounceMs);

	const handleChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const value = e.target.value;
			setInputValue(value);
			debouncedSearch(value);
		},
		[debouncedSearch],
	);

	const handleClear = useCallback(() => {
		setInputValue("");
		cancelDebounce();
		onSearch("");
	}, [cancelDebounce, onSearch]);

	return (
		<div className="relative w-full max-w-xl">
			{/* Ícone de lupa */}
			<svg
				className="absolute top-1/2 left-4 z-10 h-4 w-4 -translate-y-1/2 text-white"
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden="true"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M21 21l-4.35-4.35M16.5 10.5a6 6 0 11-12 0 6 6 0 0112 0z"
				/>
			</svg>

			<input
				id="person-search-input"
				type="text"
				value={inputValue}
				onChange={handleChange}
				placeholder="Buscar personagem..."
				autoComplete="off"
				className="w-full rounded-xl border border-yellow-400/20 bg-gray-900/70 py-3 pr-10 pl-11 text-sm text-gray-100 placeholder-gray-500 backdrop-blur-sm transition-all duration-200 outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/30"
			/>

			{inputValue && (
				<button
					id="person-search-clear-btn"
					type="button"
					onClick={handleClear}
					aria-label="Limpar busca"
					className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-gray-500 transition-colors hover:text-yellow-400"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						className="h-4 w-4"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			)}
		</div>
	);
}
