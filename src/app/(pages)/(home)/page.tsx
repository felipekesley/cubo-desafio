import { PeopleScreen } from "@/features/people/components/people-screen";
import { PersonSkeletonGrid } from "@/features/people/components/person-skeleton";
import { Suspense } from "react";

export default function Home() {
	return (
		<main className="min-h-screen bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-7xl">
				<header className="mb-10 text-center">
					<p className="mb-2 text-xs font-semibold tracking-[0.3em] text-yellow-400 uppercase">
						Star Wars Universe
					</p>
					<h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
						Personagens
					</h1>
					<p className="mt-3 text-base text-gray-400">
						Explore os personagens do universo Star Wars com dados da{" "}
						<a
							href="https://swapi.dev"
							target="_blank"
							rel="noopener noreferrer"
							className="text-yellow-400 underline-offset-2 hover:underline"
						>
							SWAPI
						</a>
					</p>
				</header>

				<Suspense
					fallback={
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
							<PersonSkeletonGrid />
						</div>
					}
				>
					<PeopleScreen />
				</Suspense>
			</div>
		</main>
	);
}
