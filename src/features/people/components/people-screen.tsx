"use client";

import { PersonList } from "@/features/people/components/person-list";
import { PersonSearch } from "@/features/people/components/person-search";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function PeopleScreen() {
	const searchParams = useSearchParams();
	const router = useRouter();

	const search = searchParams.get("q") ?? "";

	const handleSearch = useCallback(
		(value: string) => {
			const params = new URLSearchParams(searchParams.toString());

			if (value) {
				params.set("q", value);
			} else {
				params.delete("q");
			}

			router.replace(`?${params.toString()}`, { scroll: false });
		},
		[router, searchParams],
	);

	return (
		<>
			<div className="mb-8 flex justify-center">
				<PersonSearch onSearch={handleSearch} defaultValue={search} />
			</div>

			<PersonList search={search || undefined} />
		</>
	);
}
