export const QUERY_KEYS = {
	people: {
		all: ["people"] as const,
		list: (page: number) => ["people", "list", page] as const,
		infinite: (search?: string) => ["people", "infinite", search ?? ""] as const,
		detail: (id: string) => ["people", "detail", id] as const,
	},
} as const;
