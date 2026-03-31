import { QUERY_KEYS } from "@/constants/query-keys";
import { useInfiniteQuery } from "@tanstack/react-query";
import { peopleService } from "@/features/people/services/people.service";
import type { PeopleResponse } from "@/features/people/types/people.types";

type UseInfinitePeopleParams = {
	search?: string;
};

export const useInfinitePeople = ({ search }: UseInfinitePeopleParams = {}) => {
	return useInfiniteQuery<PeopleResponse>({
		queryKey: QUERY_KEYS.people.infinite(search),
		queryFn: ({ pageParam }) =>
			peopleService.getPeople({
				page: pageParam as number,
				search,
			}),
		initialPageParam: 1,
		getNextPageParam: (lastPage, _, lastPageParam) => {
			if (!lastPage.next) return undefined;
			return (lastPageParam as number) + 1;
		},
		staleTime: 1000 * 60 * 5,
	});
};
