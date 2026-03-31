export default function LoadingPersonDetail() {
	return (
		<main className="min-h-screen bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-3xl animate-pulse">
				<div className="mb-8 flex items-center gap-2">
					<div className="h-4 w-4 rounded-full bg-gray-800" />
					<div className="h-4 w-28 rounded-md bg-gray-800" />
				</div>

				<div className="relative mb-8 overflow-hidden rounded-2xl border border-yellow-400/5 bg-gray-900/60 p-8">
					<div className="relative">
						<div className="mb-2 flex items-center gap-3">
							<div className="h-5 w-12 rounded-full border border-yellow-400/10 bg-yellow-400/5" />
						</div>

						<div className="mt-3">
							<div className="h-10 w-3/4 rounded-md bg-yellow-400/10 sm:w-1/2" />
						</div>

						<div className="mt-4 flex gap-4">
							<div className="h-4 w-24 rounded-md bg-gray-800" />
							<div className="h-4 w-32 rounded-md bg-gray-800" />
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 gap-6">
					<section className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
						<div className="mb-4 h-4 w-32 rounded bg-gray-800" />

						<div className="mt-3">
							{Array.from({ length: 5 }).map((_, i) => (
								<div
									key={i}
									className="flex items-center justify-between border-b border-gray-800 py-3 last:border-0"
								>
									<div className="h-4 w-24 rounded bg-gray-800" />
									<div className="h-4 w-16 rounded bg-gray-700" />
								</div>
							))}
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
