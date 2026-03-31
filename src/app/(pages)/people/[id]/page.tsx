import { PersonDetail } from "@/features/people/components/person-detail";
import { peopleService } from "@/features/people/services/people.service";
import { extractIdFromUrl } from "@/features/people/utils/people.utils";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 86400; // Cache ISR de 24h

type Props = {
	params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
	try {
		const { results } = await peopleService.getPeople({ page: 1 });
		return results.map((person) => ({
			id: extractIdFromUrl(person.url),
		}));
	} catch {
		return [];
	}
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { id } = await params;

	try {
		const person = await peopleService.getPersonById(id);
		return {
			title: `${person.name} — Star Wars`,
			description: `Conheça ${person.name}, personagem do universo Star Wars. Nascimento: ${person.birth_year}, gênero: ${person.gender}.`,
		};
	} catch {
		return {
			title: "Personagem não encontrado — Star Wars",
		};
	}
}

export default async function PersonPage({ params }: Props) {
	const { id } = await params;

	try {
		const person = await peopleService.getPersonById(id);
		return (
			<main className="min-h-screen bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
				<PersonDetail person={person} />
			</main>
		);
	} catch {
		notFound();
	}
}
