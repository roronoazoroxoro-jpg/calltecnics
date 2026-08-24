import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="text-sm tracking-[0.18em] text-[#e8c46e] uppercase">
          CallTecnics
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Esa pantalla no existe</h1>
        <Link href="/" className="mt-4 inline-block text-[#5ee0b5]">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
