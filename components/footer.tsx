import Image from "next/image";
import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-petrol-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/logo-vitto-mare.png"
              alt="Logo de Vitto Mare"
              width={72}
              height={72}
              className="h-16 w-16"
            />
            <p className="display mt-5 text-2xl tracking-[0.1em]">
              VITTO <span className="text-aqua">MARE</span>
            </p>
            <p className="mt-1.5 text-[0.6rem] font-medium uppercase tracking-[0.42em] text-white/50">
              Pescados · Mariscos
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Pescados y mariscos premium, seleccionados a diario y entregados con
              cadena de frío garantizada. {SITE.tagline}.
            </p>
            <a
              href={waLink("Hola Vitto Mare, quiero hacer una consulta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition-all hover:border-aqua hover:text-aqua"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Escribinos por WhatsApp
            </a>
          </div>

          <nav aria-label="Tienda">
            <p className="kicker text-aqua">Tienda</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li><Link href="/productos" className="transition-colors hover:text-white">Catálogo completo</Link></li>
              <li><Link href="/productos?cat=pescados" className="transition-colors hover:text-white">Pescados</Link></li>
              <li><Link href="/productos?cat=mariscos" className="transition-colors hover:text-white">Mariscos</Link></li>
              <li><Link href="/productos?cat=sushi" className="transition-colors hover:text-white">Sushi &amp; Sashimi</Link></li>
            </ul>
          </nav>

          <nav aria-label="Empresa">
            <p className="kicker text-aqua">Vitto Mare</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li><Link href="/nosotros" className="transition-colors hover:text-white">Nuestra historia</Link></li>
              <li><Link href="/recetas" className="transition-colors hover:text-white">Recetas</Link></li>
              <li><Link href="/envios" className="transition-colors hover:text-white">Envíos y cobertura</Link></li>
            </ul>
          </nav>

          <nav aria-label="Contacto">
            <p className="kicker text-aqua">Contacto</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</p>
          <p>Cadena de frío garantizada · Pagos: MercadoPago, transferencia y tarjetas</p>
        </div>
      </div>
    </footer>
  );
}
