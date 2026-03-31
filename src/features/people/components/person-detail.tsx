import { BackButton } from "@/components/ui/back-button";
import { GENDER_LABEL } from "@/features/people/constants/people.constants";
import type { Person } from "@/features/people/types/people.types";
import { extractIdFromUrl } from "@/features/people/utils/people.utils";

type PersonDetailProps = {
	person: Person;
};

function StatRow({ label, value }: { label: string; value: string }) {
	const displayValue = value === "unknown" ? "—" : value;
	return (
		<div className="flex items-center justify-between border-b border-gray-800 py-3 last:border-0">
			<span className="text-sm text-gray-400">{label}</span>
			<span className="text-sm font-medium text-gray-100">{displayValue}</span>
		</div>
	);
}

export function PersonDetail({ person }: PersonDetailProps) {
	const personId = extractIdFromUrl(person.url);

	return (
		<div className="mx-auto max-w-3xl">
			<BackButton />

			{/* Header do personagem */}
			<div className="relative mb-8 overflow-hidden rounded-2xl border border-yellow-400/15 bg-gray-900/80 p-8 backdrop-blur-sm">
				<div className="pointer-events-none absolute inset-0 bg-linear-to-br from-yellow-400/5 via-transparent to-indigo-900/10" />
				<div className="relative">
					<div className="mb-1 flex items-center gap-3">
						<span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-2.5 py-0.5 text-xs text-yellow-400">
							#{personId}
						</span>
					</div>
					<h1 className="text-3xl font-bold text-yellow-300 sm:text-4xl">
						{person.name}
					</h1>
					<p className="mt-2 text-sm text-gray-400">
						{GENDER_LABEL[person.gender] ?? person.gender} · Nascimento:{" "}
						{person.birth_year}
					</p>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6">
				{/* Atributos  */}
				<section className="rounded-xl border border-gray-800 bg-gray-900/60 p-6">
					<h2 className="mb-1 text-xs font-semibold tracking-widest text-gray-500 uppercase">
						Atributos físicos
					</h2>
					<div className="mt-3">
						<StatRow
							label="Altura"
							value={person.height !== "unknown" ? `${person.height} cm` : "unknown"}
						/>
						<StatRow
							label="Peso"
							value={person.mass !== "unknown" ? `${person.mass} kg` : "unknown"}
						/>
						<StatRow label="Cor do cabelo" value={person.hair_color} />
						<StatRow label="Cor da pele" value={person.skin_color} />
						<StatRow label="Cor dos olhos" value={person.eye_color} />
					</div>
				</section>
			</div>
		</div>
	);
}
