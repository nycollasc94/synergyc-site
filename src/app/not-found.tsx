import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl font-bold text-brand-200">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-ink">Página não encontrada</h1>
      <p className="mt-2 text-sm text-gray-500">O conteúdo que você procura não existe ou foi movido.</p>
      <Link href="/" className="mt-6 rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white hover:bg-brand-600">Voltar ao início</Link>
    </div>
  );
}
