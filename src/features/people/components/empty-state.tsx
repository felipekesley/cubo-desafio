type EmptyStateProps = {
	search?: string;
};

export function EmptyState({ search }: EmptyStateProps) {
	return (
		<div className="flex flex-col items-center gap-3 py-20 text-center">
			<span className="text-4xl">🔭</span>
			<p className="text-lg font-medium text-gray-300">
				{search
					? `Nenhum personagem encontrado para "${search}"`
					: "Nenhum personagem encontrado"}
			</p>
			<p className="text-sm text-gray-500">Tente buscar por outro nome</p>
		</div>
	);
}
