import { PeopleResponseSchema, PersonSchema } from "@/features/people/schemas/people.schema";
import { z } from "zod";

export type Person = z.infer<typeof PersonSchema>;
export type PeopleResponse = z.infer<typeof PeopleResponseSchema>;
