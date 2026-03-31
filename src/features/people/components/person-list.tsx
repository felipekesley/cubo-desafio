"use client";

import { InfiniteScrollTrigger } from "@/components/ui/infinite-scroll-trigger";
import { EmptyState } from "@/features/people/components/empty-state";
import { ErrorState } from "@/features/people/components/error-state";
import { PersonCard } from "@/features/people/components/person-card";
import { PersonSkeletonGrid } from "@/features/people/components/person-skeleton";
import { useInfinitePeople } from "@/features/people/hooks/use-infinite-people";
import type { Person } from "@/features/people/types/people.types";
import { useCallback } from "react";

interface PersonListProps {
	search?: string;
}

export function PersonList({ search }: PersonListProps) {
	const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage, isError, refetch } =
		useInfinitePeople({ search });

	const handleIntersect = useCallback(() => {
		fetchNextPage();
	}, [fetchNextPage]);

	const people: Person[] = data?.pages.flatMap((page) => page.results) ?? [];
	const isEmpty = !isLoading && people.length === 0;

	if (isError) {
		return <ErrorState onRetry={refetch} />;
	}

	return (
		<section aria-label="Lista de personagens Star Wars">
			{/* Contador */}
			{!isLoading && data && (
				<p className="mb-4 text-center text-sm text-gray-500">
					Exibindo {people.length} de {data.pages[0].count} personagens
					{search && <span className="text-yellow-400"> para "{search}"</span>}
				</p>
			)}

			{isEmpty && <EmptyState search={search} />}

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{isLoading ? (
					<PersonSkeletonGrid count={10} />
				) : (
					people.map((person) => <PersonCard key={person.url} person={person} />)
				)}

				{isFetchingNextPage && <PersonSkeletonGrid count={4} />}
			</div>

			<InfiniteScrollTrigger
				onIntersect={handleIntersect}
				isLoading={isFetchingNextPage}
				hasNextPage={!!hasNextPage}
			/>
		</section>
	);
}
