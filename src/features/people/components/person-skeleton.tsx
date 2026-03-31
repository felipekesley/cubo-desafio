export function PersonSkeleton() {
	return (
		<div className="animate-pulse rounded-xl border border-yellow-400/10 bg-gray-900/60 p-6">
			<div className="mb-4 h-6 w-3/4 rounded-md bg-gray-700" />
			<div className="space-y-2">
				<div className="h-4 w-1/2 rounded bg-gray-800" />
				<div className="h-4 w-2/3 rounded bg-gray-800" />
				<div className="h-4 w-1/3 rounded bg-gray-800" />
			</div>
			<div className="mt-4 flex gap-2">
				<div className="h-6 w-16 rounded-full bg-gray-700" />
				<div className="h-6 w-20 rounded-full bg-gray-700" />
			</div>
		</div>
	);
}

export function PersonSkeletonGrid({ count = 10 }: { count?: number }) {
	return (
		<>
			{Array.from({ length: count }).map((_, i) => (
				<PersonSkeleton key={i} />
			))}
		</>
	);
}
