type ErrorStateProps = {
	onRetry: () => void;
};

export function ErrorState({ onRetry }: ErrorStateProps) {
	return (
		<div className="flex flex-col items-center gap-4 py-20 text-center">
			<span className="text-4xl">⚠️</span>
			<p className="text-lg font-medium text-red-400">Erro ao carregar personagens</p>
			<p className="text-sm text-gray-500">Verifique sua conexão e tente novamente</p>
			<button
				id="person-list-retry-btn"
				type="button"
				onClick={onRetry}
				className="rounded-lg border border-yellow-400/30 bg-yellow-400/10 px-5 py-2 text-sm text-yellow-300 transition-colors hover:bg-yellow-400/20"
			>
				Tentar novamente
			</button>
		</div>
	);
}
