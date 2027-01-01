import Image from "next/image";
import { clients } from "@/data/clients";

export default function ClientCarousel() {
  const half = Math.ceil(clients.length / 2);

  return (
    <section className="w-full py-16 bg-black overflow-hidden flex flex-col">
      {/* Cabecera del Carrusel */}
      <div className="px-6 lg:px-16 max-w-7xl mx-auto w-full mb-8 md:mb-10">
        <span className="block text-center text-xs uppercase tracking-widest text-neutral-400 font-semibold">
          CLIENTES
        </span>
        <h2 className="text-[1.4rem] text-center lg:text-3xl font-bold text-white tracking-tight mt-1">
          CLIENTES QUE HAN CONFIADO EN PROMETHEUS VISUALS
        </h2>
      </div>

      {/* Dos filas en movimiento, cada una hacia un lado */}
      <div className="flex flex-col gap-3 md:gap-6">
        <LogoRow clients={clients.slice(0, half)} animation="animate-marquee" />
        <LogoRow clients={clients.slice(half)} animation="animate-marquee-reverse" />
      </div>
    </section>
  );
}

// Dos bloques idénticos y pegados. El padding derecho de cada bloque es igual
// al gap, para que el bucle no salte.
function LogoRow({ clients, animation }) {
  return (
    <div className={`flex shrink-0 w-max select-none hover:[animation-play-state:paused] will-change-transform ${animation}`}>
      {[false, true].map((isCopy) => (
        <ul key={String(isCopy)}
          aria-hidden={isCopy || undefined}
          className="flex shrink-0 gap-3 pr-3 md:gap-6 md:pr-6"
        >
          {clients.map((client) => (
            <LogoCard key={client.file} client={client} />
          ))}
        </ul>
      ))}
    </div>
  );
}

function LogoCard({ client }) {
  return (
    <li className="relative h-32 w-36 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors duration-300 hover:border-white/25 md:h-48 md:w-64">
      {/* Los logos traen mucho margen dentro de la imagen: se amplían */}
      <div className="relative h-full w-full scale-150">
        <Image
          src={`/logos/${client.file}.webp`}
          alt={client.alt}
          fill
          sizes="(max-width: 768px) 200px, 300px"
          className={`object-contain ${client.dark ? "invert brightness-125" : "brightness-125"}`}
        />
      </div>
    </li>
  );
}
