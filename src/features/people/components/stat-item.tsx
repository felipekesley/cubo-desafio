type StatItemProps = {
	label: string;
	value: string;
};

export function StatItem({ label, value }: StatItemProps) {
	return (
		<div className="flex flex-col gap-0.5">
			<span className="text-xs font-medium tracking-widest text-gray-500 uppercase">
				{label}
			</span>
			<span className="text-sm text-gray-200">{value === "unknown" ? "—" : value}</span>
		</div>
	);
}
