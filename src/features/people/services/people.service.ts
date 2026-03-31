import { PeopleResponseSchema, PersonSchema } from "@/features/people/schemas/people.schema";
import type { PeopleResponse, Person } from "@/features/people/types/people.types";
import { axiosClient } from "@/lib/axios";
import { cache } from "react";

type GetPeopleParams = {
	page: number;
	search?: string;
};

export const peopleService = {
	getPeople: async ({ page, search }: GetPeopleParams): Promise<PeopleResponse> => {
		const { data } = await axiosClient.get("/people", {
			params: {
				page,
				...(search && { search }),
			},
		});

		return PeopleResponseSchema.parse(data);
	},

	getPersonById: cache(async (id: string): Promise<Person> => {
		const { data } = await axiosClient.get(`/people/${id}`);
		return PersonSchema.parse(data);
	}),
};
