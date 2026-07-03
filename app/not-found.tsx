import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-petrol-deep px-6 text-center text-white">
      <p className="kicker text-aqua">Error 404</p>
      <h1 className="display mt-4 text-4xl md:text-6xl">
        Esta página se fue a pescar.
      </h1>
      <p className="mt-4 max-w-md text-white/70">
        No encontramos lo que buscabas, pero el catálogo está lleno de cosas mejores.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-cream px-8 py-4 text-sm font-semibold text-petrol-deep transition-transform hover:scale-[1.04]"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
