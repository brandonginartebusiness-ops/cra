import Image from "next/image";
import Link from "next/link";

const photos = [
  { src: "/images/projects/shingle-roof-damage.jpeg", title: "Roof damage", caption: "Missing shingles and exposed roof underlayment.", alt: "Shingle roof with broad areas of missing shingles and exposed underlayment" },
  { src: "/images/projects/fire-damage-exterior.jpeg", title: "Fire damage", caption: "Charred framing and damage around an exterior structure.", alt: "Fire-damaged exterior structure with charred roof framing and debris" },
  { src: "/images/projects/exterior-debris.jpeg", title: "Exterior damage", caption: "Collapsed metal panels and damaged fencing.", alt: "Collapsed metal panels and damaged chain-link fencing in a residential yard" },
];

export default function ProjectPhotos() {
  return (
    <section id="project-photos" className="bg-cra-navy py-16 text-cra-on-dark lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cra-sky">From the field</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Real damage. A closer look.</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cra-on-dark-muted">Photos from Claim Remedy’s project files. From the roof to the surrounding property, every detail helps tell the story.</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-cra-sky underline underline-offset-4 md:self-auto">Have damage like this? Let’s talk <span aria-hidden="true">→</span></Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {photos.map(photo => (
            <figure key={photo.src}>
              <a href={photo.src} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden rounded-xl focus-visible:outline-cra-sky" aria-label={`View full photo: ${photo.title} (opens in a new tab)`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 390px, (min-width: 640px) 33vw, calc(100vw - 48px)" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              </a>
              <figcaption className="mt-4"><p className="text-sm font-semibold">{photo.title}</p><p className="mt-1 text-sm leading-relaxed text-cra-on-dark-muted">{photo.caption}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
