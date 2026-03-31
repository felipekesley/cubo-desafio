"use client";

import { useRouter } from "next/navigation";

export function BackButton() {
	const router = useRouter();

	return (
		<button
			type="button"
			onClick={() => router.back()}
			className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:cursor-pointer hover:text-yellow-400"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				className="h-4 w-4"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
			</svg>
			Voltar para lista
		</button>
	);
}
