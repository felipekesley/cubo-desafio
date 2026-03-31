import { StatItem } from "@/features/people/components/stat-item";
import { GENDER_LABEL } from "@/features/people/constants/people.constants";
import type { Person } from "@/features/people/types/people.types";
import { extractIdFromUrl } from "@/features/people/utils/people.utils";
import Link from "next/link";

type PersonCardProps = {
	person: Person;
};

export function PersonCard({ person }: PersonCardProps) {
	const personId = extractIdFromUrl(person.url);

	return (
		<Link href={`/people/${personId}`} className="block" prefetch={false}>
			<article
				id={`person-card-${personId}`}
				className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-yellow-400/10 bg-gray-900/60 p-5 backdrop-blur-sm transition-all duration-300 hover:border-yellow-400/30 hover:bg-gray-900/80 hover:shadow-lg hover:shadow-yellow-400/5"
			>
				<div className="pointer-events-none absolute inset-0 rounded-xl bg-linear-to-br from-yellow-400/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

				<div className="flex items-start justify-between gap-2">
					<h2 className="text-base font-semibold text-yellow-300 transition-colors duration-200 group-hover:text-yellow-200">
						{person.name}
					</h2>
					<span className="shrink-0 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-2 py-0.5 text-xs text-yellow-400">
						#{personId}
					</span>
				</div>

				{/* Stats */}
				<div className="grid grid-cols-2 gap-3">
					<StatItem label="Nascimento" value={person.birth_year} />
					<StatItem label="Gênero" value={GENDER_LABEL[person.gender] ?? person.gender} />
					<StatItem
						label="Altura"
						value={person.height !== "unknown" ? `${person.height} cm` : "—"}
					/>
					<StatItem
						label="Peso"
						value={person.mass !== "unknown" ? `${person.mass} kg` : "—"}
					/>
				</div>

				{/* Tags — filmes e espécies */}
				<div className="flex flex-wrap gap-1.5">
					{person.films.length > 0 && (
						<span className="rounded-full bg-indigo-900/60 px-2.5 py-0.5 text-xs text-indigo-300">
							{person.films.length} {person.films.length === 1 ? "filme" : "filmes"}
						</span>
					)}
					{person.species.length > 0 && (
						<span className="rounded-full bg-emerald-900/60 px-2.5 py-0.5 text-xs text-emerald-300">
							{person.species.length}{" "}
							{person.species.length === 1 ? "espécie" : "espécies"}
						</span>
					)}
					{person.starships.length > 0 && (
						<span className="rounded-full bg-sky-900/60 px-2.5 py-0.5 text-xs text-sky-300">
							{person.starships.length}{" "}
							{person.starships.length === 1 ? "nave" : "naves"}
						</span>
					)}
				</div>
			</article>
		</Link>
	);
}
