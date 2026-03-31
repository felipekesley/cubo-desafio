import { z } from "zod";

export const PersonSchema = z.object({
	name: z.string(),
	height: z.string(),
	mass: z.string(),
	hair_color: z.string(),
	skin_color: z.string(),
	eye_color: z.string(),
	birth_year: z.string(),
	gender: z.string(),
	homeworld: z.url(),
	films: z.array(z.url()),
	species: z.array(z.url()),
	vehicles: z.array(z.url()),
	starships: z.array(z.url()),
	created: z.iso.datetime(),
	edited: z.iso.datetime(),
	url: z.url(),
});

export const SWAPIResponseSchema = <T extends z.ZodType>(itemSchema: T) =>
	z.object({
		count: z.number(),
		next: z.url().nullable(),
		previous: z.url().nullable(),
		results: z.array(itemSchema),
	});

export const PeopleResponseSchema = SWAPIResponseSchema(PersonSchema);
