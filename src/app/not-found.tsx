import Link from "next/link";

export default function NotFound() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-4 text-center">
			<p className="mb-4 text-xs font-semibold tracking-[0.3em] text-yellow-400 uppercase">
				Error 404
			</p>

			<h1 className="mb-3 text-6xl font-bold tracking-tight text-white sm:text-8xl">
				4<span className="text-yellow-400">0</span>4
			</h1>

			<p className="mb-2 text-xl font-semibold text-gray-200 sm:text-2xl">
				Isso não é o droide que você procura.
			</p>

			<p className="mb-10 max-w-md text-sm text-gray-500">
				A página que você tentou acessar não existe nesta galáxia. Verifique o endereço ou
				volte para a lista de personagens.
			</p>

			<div className="mb-10 flex items-center gap-3">
				<div className="h-px w-16 bg-yellow-400/20" />
				<span className="text-xs text-yellow-400/50">✦</span>
				<div className="h-px w-16 bg-yellow-400/20" />
			</div>

			<Link
				href="/"
				className="inline-flex items-center gap-2 rounded-xl border border-yellow-400/30 bg-yellow-400/10 px-6 py-3 text-sm font-medium text-yellow-300 transition-all duration-200 hover:border-yellow-400/50 hover:bg-yellow-400/20 hover:shadow-lg hover:shadow-yellow-400/10"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="h-4 w-4"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					aria-hidden="true"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M15 19l-7-7 7-7"
					/>
				</svg>
				Voltar para a galáxia
			</Link>
		</main>
	);
}
