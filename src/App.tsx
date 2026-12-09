import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP);

type Chapter = {
  id: string;
  number: string;
  name: string;
  navLabel: string;
  kicker: string;
  title: string;
  intro: string;
  bannerImage: string;
  placeholderImage: string;
  theme: "aqua" | "lime" | "forest" | "black" | "yellow";
  lead: string;
  blocks: { text: string; image?: string; caption: string }[];
  stats: { value: string; label: string }[];
  callout?: { quote: string; author: string; role: string };
};

export const balanceData = {
  animations: true,
  year: "2026",
  chapters: [
    {
      id: "efecto-ruta-n",
      number: "01",
      name: "El efecto Ruta N Medellín",
      navLabel: "Efecto Ruta N",
      kicker: "Una ciudad que conecta conocimiento",
      title: "La innovación se vuelve transformación cuando mejora la vida de la gente.",
      intro:
        "Ruta N articula talento, empresas, academia y Estado para convertir las capacidades de Medellín en soluciones y oportunidades.",
      bannerImage: "/assets/5be5f.png",
      placeholderImage: "/assets/efecto-ruta-n-medellin.png",
      theme: "lime",
      lead: "El efecto Ruta N se reconoce en una ciudad que aprendió a trabajar en red.",
      blocks: [
        {
          text: "Medellín hizo de la ciencia, la tecnología y la innovación una manera de responder a sus retos. Ruta N conecta el conocimiento de universidades, empresas, instituciones y comunidades para que una buena idea encuentre aliados, recursos y un territorio donde ponerse a prueba.",
          caption: "Ruta N conecta las capacidades del ecosistema de innovación.",
        },
        {
          text: "Ese trabajo sostenido permite que los proyectos no se queden en el papel. Las soluciones avanzan desde la investigación hasta su aplicación, mientras el talento local encuentra nuevas rutas para aprender, emprender y crecer sin perder su vínculo con la ciudad.",
          caption: "Conocimiento local convertido en oportunidades para Medellín.",
        },
        {
          text: "El resultado no pertenece a una sola organización. Es una capacidad colectiva que acerca actores distintos, multiplica la inversión y hace posible que Medellín comparta con el mundo lo que aprende en su propio territorio.",
          caption: "Una red de ciudad que trabaja con un propósito común.",
        },
      ],
      stats: [
        { value: "3,23 %", label: "del PIB invertido en actividades de CTI en 2025" },
        { value: "6", label: "capítulos que muestran el impacto de esta red" },
        { value: "+15 años", label: "conectando conocimiento y oportunidades" },
      ],
    },
    {
      id: "futumed",
      number: "02",
      name: "FutuMed",
      navLabel: "FutuMed",
      kicker: "Un laboratorio a cielo abierto",
      title: "El conocimiento se activa cuando responde a lo que la ciudad necesita.",
      intro:
        "FutuMed reúne a quienes viven los desafíos del territorio con quienes aportan conocimiento, tecnología y financiación para resolverlos.",
      bannerImage: "/images/chapters/futumed.webp",
      placeholderImage: "/assets/photo-placeholder-futumed.png",
      theme: "aqua",
      lead: "Medellín convierte sus desafíos en proyectos colaborativos que pueden probarse en condiciones reales.",
      blocks: [
        {
          text: "En el norte de Medellín conviven universidades, hospitales, centros de investigación, espacios culturales y los barrios que les dan vida. De esa cercanía nace FutuMed, la primera Zona de Tratamiento Especial del Distrito de Ciencia, Tecnología e Innovación.",
          caption: "El norte de Medellín: universidades, hospitales y barrios.",
        },
        {
          text: "Allí, universidad, empresa, Estado y ciudadanía trabajan con una metodología creada por Ruta N para identificar, priorizar y resolver desafíos críticos. Lo que funciona en un barrio puede llevarse a otros territorios que comparten la misma pregunta.",
          caption: "Mesa de trabajo de FutuMed con comunidad y academia.",
        },
        {
          text: "Las soluciones ya toman forma: monitoreo de aguas residuales para aprovechar su potencial energético, alternativas para residuos orgánicos, tecnologías para regenerar nervios periféricos y nuevas opciones de movilidad para personas con movilidad reducida.",
          caption: "Pruebas en territorio: FotonIA o Mobility for All.",
        },
      ],
      stats: [
        {
          value: "$20.300 M",
          label: "de inversión en ciencia, tecnología e innovación en FutuMed",
        },
        { value: "16", label: "desarrollos tecnológicos en marcha" },
        { value: "13", label: "soluciones potenciadas para retos de ciudad" },
      ],
    },
    {
      id: "conexion-con-el-mundo",
      number: "03",
      name: "Medellín piensa en red global y actúa desde su territorio",
      navLabel: "Red global",
      kicker: "Habilitar la conexión con el mundo",
      title: "Medellín aprende del mundo y comparte con el mundo lo que sabe hacer.",
      intro:
        "Una red global pone conocimiento, cooperación y nuevas oportunidades al alcance de la ciudad y de América Latina.",
      bannerImage: "/images/chapters/red-global.webp",
      placeholderImage: "/assets/photo-placeholder-red-global.png",
      theme: "forest",
      lead: "Cada conexión puede abrir una puerta distinta: aprender, contrastar una idea, llevar un caso local más lejos.",
      blocks: [
        {
          text: "El Centro para la Cuarta Revolución Industrial de Medellín es el único de América Latina y de habla hispana en la red mundial del Foro Económico Mundial. Desde allí, Ruta N conecta capacidades locales con organizaciones como Google, NVIDIA, Visa y Salesforce.",
          caption: "Centro para la Cuarta Revolución Industrial.",
        },
        {
          text: "Con Google, 30.000 personas se formaron en inteligencia artificial y habilidades digitales. EstudIA llevó ese aprendizaje a 2.166 estudiantes de colegios públicos y fue destacado como caso de impacto por el Foro Económico Mundial.",
          caption: "Formación en IA con Google o EstudIA.",
        },
        {
          text: "La conexión también funciona en sentido contrario. La experiencia del primer acueducto rural inteligente de Medellín llegó a Pioneering Places, una iniciativa en la que la ciudad comparte aprendizajes junto a Montreal, Nairobi y Utrecht.",
          caption: "Acueducto rural inteligente de la vereda San José.",
        },
      ],
      stats: [
        { value: "30.000", label: "personas formadas con Google" },
        { value: "2.166", label: "estudiantes vinculados a EstudIA" },
        { value: "+30", label: "empresas colombianas postuladas a MINDS" },
      ],
    },
    {
      id: "empresas-de-alto-impacto",
      number: "04",
      name: "Empresas que nacen en Medellín y crecen a nivel global",
      navLabel: "Empresas",
      kicker: "Negocios de alto impacto",
      title: "El ecosistema pasó de financiar ideas a financiar crecimiento.",
      intro:
        "2026 fue el mejor año en la historia del capital de riesgo y del crecimiento de startups en Medellín.",
      bannerImage: "/images/chapters/empresas.webp",
      placeholderImage: "/assets/photo-placeholder-empresas.png",
      theme: "black",
      lead: "El reto ahora es convertir el récord en regla y hacer del crecimiento una capacidad permanente de ciudad.",
      blocks: [
        {
          text: "En 2024, las startups de Medellín levantaron menos de USD 40 millones. En 2026, el capital levantado sumó USD 348 millones: más del doble que en 2025 y ocho veces el registro de dos años atrás.",
          caption: "Equipo de una startup de Medellín.",
        },
        {
          text: "Medellín Venture Capital formó nuevos inversionistas, conectó capital local y multiplicó recursos. En dos años, la ciudad pasó de dos a más de diez vehículos de inversión y más de 35 fondos internacionales invierten activamente en Medellín.",
          caption: "Inversionistas de Medellín Venture Capital.",
        },
        {
          text: "La conexión con clientes completa el recorrido. Medellín Next ha fortalecido a más de 150 startups y Venture Client abrió operaciones de grandes compañías para probar soluciones locales en condiciones reales.",
          caption: "Piloto de Venture Client.",
        },
      ],
      stats: [
        { value: "USD 348 M", label: "levantados por startups de Medellín" },
        { value: "+100", label: "startups venden más de USD 1 millón al año" },
        { value: "+17.000", label: "empleos directos en el ecosistema tecnológico" },
        { value: "+740", label: "startups mapeadas y conectadas" },
      ],
    },
    {
      id: "gen-n",
      number: "05",
      name: "Medellín tiene un Gen que se reconoce en su gente",
      navLabel: "Gen N",
      kicker: "Talento · Gen N",
      title: "El futuro de Medellín está en la gente que se atreve a hacer una pregunta.",
      intro:
        "El Gen N aparece a cualquier edad: en quien aprende, emprende, investiga y pone su experiencia al servicio de una idea.",
      bannerImage: "/images/chapters/gen-n.webp",
      placeholderImage: "/assets/photo-placeholder-gen-n.png",
      theme: "yellow",
      lead: "La innovación empieza en el colegio, crece en los barrios y se renueva durante toda la vida.",
      blocks: [
        {
          text: "Generación Tech lleva al aula una pregunta cercana: ¿qué les gustaría cambiar del lugar donde viven? A partir de sus respuestas, niñas, niños y adolescentes aprenden a investigar, diseñar y probar ideas en equipo.",
          caption: "Feria de Generación Tech.",
        },
        {
          text: "Gen N reconoce a jóvenes que ya transforman sus territorios desde la ciencia, el arte, la tecnología, los negocios, el trabajo comunitario y la sostenibilidad. Más de 27.000 personas participaron en la votación de sus proyectos.",
          caption: "Gala Gen N en el Parque de los Deseos.",
        },
        {
          text: "Con Horizontes Senior, personas entre 45 y 75 años desarrollan habilidades digitales para la vida cotidiana, el emprendimiento y nuevas oportunidades laborales. La herramienta puede ser nueva; la experiencia que le da sentido lleva toda una vida.",
          caption: "Taller de Horizontes Senior.",
        },
      ],
      stats: [
        { value: "+6.000", label: "estudiantes en Generación Tech" },
        { value: "+200", label: "colegios públicos y privados participantes" },
        { value: "121", label: "postulaciones de jóvenes referentes a Gen N" },
        { value: "80", label: "proyectos escolares presentados" },
      ],
      callout: {
        quote:
          "El gran poder de Medellín está en su gente. Cada generación tiene algo que enseñarle a la ciudad y algo que todavía quiere aprender.",
        author: "Carolina Londoño Peláez",
        role: "Directora ejecutiva de Ruta N",
      },
    },
    {
      id: "inversion-en-talento",
      number: "06",
      name: "Medellín invierte en lo que su gente sabe hacer",
      navLabel: "Inversión",
      kicker: "Capacidades que se convierten en futuro",
      title: "Invertir en talento local es ampliar las oportunidades de toda la ciudad.",
      intro:
        "Medellín fortalece las capacidades de su gente para que el conocimiento se traduzca en empleo, empresas y soluciones.",
      bannerImage: "/images/chapters/inversion.webp",
      placeholderImage: "/assets/photo-placeholder-inversion.png",
      theme: "aqua",
      lead: "La inversión más valiosa es la que permanece en las personas y circula por el territorio.",
      blocks: [
        {
          text: "La ciudad invierte en formación, investigación aplicada y acompañamiento empresarial porque sabe que el talento necesita condiciones para crecer. Cada programa busca cerrar la distancia entre lo que las personas saben hacer y las oportunidades que ofrece una economía basada en conocimiento.",
          caption: "Talento de Medellín desarrollando nuevas capacidades.",
        },
        {
          text: "Esa apuesta conecta a estudiantes, investigadores, emprendedores y empresas con laboratorios, mentorías, financiación y acceso a redes. Así, una capacidad individual puede convertirse en una solución útil, una empresa sostenible o un nuevo empleo. El conocimiento queda instalado en el territorio y Medellín consolida una base más sólida para responder a los desafíos que vienen.",
          caption: "Formación y acompañamiento para crear oportunidades.",
        },
      ],
      stats: [
        { value: "+17.000", label: "empleos directos en el ecosistema tecnológico" },
        { value: "+6.000", label: "estudiantes vinculados a Generación Tech" },
        { value: "+740", label: "startups mapeadas y conectadas" },
      ],
    },
  ] satisfies Chapter[],
};

const yearStats = [
  { value: "10,9", label: "startups por cada 100.000 habitantes" },
  { value: "USD 348 M", label: "levantados por startups de Medellín" },
  { value: "100", label: "startups venden más de USD 1 millón al año" },
  { value: "17.000", label: "empleos directos en el ecosistema tecnológico" },
];

function ArrowIcon({ direction = "down" }: { direction?: "down" | "up" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon arrow-icon--${direction}`}
      viewBox="0 0 24 24"
      width="20"
      height="20"
    >
      <path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
      <path
        d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const [displayValue, setDisplayValue] = useState(value.replace(/\d[\d.,]*/, "0"));

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const match = value.match(/\d[\d.,]*/);
    if (!match) return;

    const rawNumber = match[0];
    const decimalSeparator = rawNumber.includes(",")
      ? ","
      : rawNumber.includes(".") && rawNumber.split(".").at(-1)?.length !== 3
        ? "."
        : "";
    const decimals = decimalSeparator ? (rawNumber.split(decimalSeparator).at(-1)?.length ?? 0) : 0;
    const target = Number(
      decimalSeparator === ","
        ? rawNumber.replace(/\./g, "").replace(",", ".")
        : decimalSeparator === "."
          ? rawNumber.replace(/,/g, "")
          : rawNumber.replace(/[.,]/g, ""),
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setDisplayValue(value);
          observer.disconnect();
          return;
        }

        const startedAt = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - startedAt) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          const localized = current.toLocaleString("es-CO", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          });
          setDisplayValue(value.replace(rawNumber, localized));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);

  return <strong ref={ref}>{displayValue}</strong>;
}

function StoryImage({
  block,
  placeholderImage,
  bannerImage,
  blockIndex,
}: {
  block: { text: string; image?: string; caption: string };
  placeholderImage: string;
  bannerImage: string;
  blockIndex: number;
}) {
  const fallbackImages = [
    placeholderImage,
    bannerImage,
    "/assets/photo-placeholder.png",
  ];
  const image = block.image ?? fallbackImages[blockIndex % fallbackImages.length];

  return (
    <img
      className="story-image-placeholder"
      src={image}
      alt={block.caption}
      loading="lazy"
    />
  );
}

function ChapterSection({
  chapter,
  index,
}: {
  chapter: Chapter;
  index: number;
}) {
  const [activeBlock, setActiveBlock] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateActiveBlock = () => {
      const body = bodyRef.current;
      if (!body) return;

      const bounds = body.getBoundingClientRect();
      const viewportMarker = window.innerHeight * 0.5;
      const progress = Math.min(1, Math.max(0, (viewportMarker - bounds.top) / bounds.height));
      const lastBlock = chapter.blocks.length - 1;
      const nextBlock = Math.min(lastBlock, progress >= 0.82 ? 2 : progress >= 0.5 ? 1 : 0);

      setActiveBlock((current) => (current === nextBlock ? current : nextBlock));
    };

    updateActiveBlock();
    window.addEventListener("scroll", updateActiveBlock, { passive: true });
    window.addEventListener("resize", updateActiveBlock);

    return () => {
      window.removeEventListener("scroll", updateActiveBlock);
      window.removeEventListener("resize", updateActiveBlock);
    };
  }, [chapter.id, chapter.blocks.length]);

  return (
    <section
      id={chapter.id}
      className={`chapter chapter--${chapter.theme} ${index % 2 ? "chapter--reverse" : ""}`}
    >
      <div className="chapter-opening">
        <div className="chapter-opening-inner">
          <div className="chapter-folio">
            <span>Capítulo {chapter.number}</span>
            <span>Balance {balanceData.year}</span>
          </div>
          <div className="chapter-opening-main">
            <div className="chapter-opening-media">
              <StoryImage
                block={chapter.blocks[0]}
                placeholderImage={chapter.placeholderImage}
                bannerImage={chapter.bannerImage}
                blockIndex={0}
              />
            </div>
            <div className="chapter-masthead">
              <div>
                <p className="eyebrow">{chapter.kicker}</p>
                <h2>{chapter.name}</h2>
              </div>
            </div>
          </div>
          <div className="chapter-deck">
            <p className="chapter-title">{chapter.title}</p>
            <div>
              <p>{chapter.intro}</p>
              <a href={`#${chapter.id}-historia`}>
                Leer capítulo{" "}
                {chapter.id === "efecto-ruta-n" ? (
                  <img src="/assets/4922a.svg" alt="" />
                ) : (
                  <ArrowIcon />
                )}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id={`${chapter.id}-historia`} className="chapter-body" ref={bodyRef}>
        <div className="chapter-media-column">
          <figure className="chapter-media">
            <div className="chapter-media-frame">
              {chapter.blocks.map((block, blockIndex) => (
                <div
                  className={`chapter-media-image ${activeBlock === blockIndex ? "is-active" : ""}`}
                  aria-hidden={activeBlock !== blockIndex}
                  key={block.caption}
                >
                  <StoryImage
                    block={block}
                    placeholderImage={chapter.placeholderImage}
                    bannerImage={chapter.bannerImage}
                    blockIndex={blockIndex}
                  />
                </div>
              ))}
            </div>
            <figcaption>
              <span>{chapter.blocks[activeBlock].caption}</span>
              <small>
                {activeBlock + 1} / {chapter.blocks.length}
              </small>
            </figcaption>
          </figure>
        </div>

        <article className="chapter-copy">
          <div className="chapter-copy-folio">
            <span>{chapter.number}</span>
            <strong>{chapter.name}</strong>
          </div>

          <h3>{chapter.lead}</h3>

          <div className="chapter-blocks">
            {chapter.blocks.map((block, blockIndex) => (
              <section
                className="chapter-text-block"
                data-block-index={blockIndex}
                key={block.text}
              >
                <figure className="story-block-media">
                  <div className="story-block-image">
                    <StoryImage
                      block={block}
                      placeholderImage={chapter.placeholderImage}
                      bannerImage={chapter.bannerImage}
                      blockIndex={blockIndex}
                    />
                  </div>
                  <figcaption>
                    <span>{block.caption}</span>
                    <small>
                      {blockIndex + 1} / {chapter.blocks.length}
                    </small>
                  </figcaption>
                </figure>
                <p>{block.text}</p>
              </section>
            ))}
          </div>

          <div className="chapter-stats" aria-label={`Cifras clave de ${chapter.name}`}>
            {chapter.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>

          {chapter.callout && (
            <figure className="chapter-quote">
              <blockquote>“{chapter.callout.quote}”</blockquote>
              <figcaption>
                <strong>{chapter.callout.author}</strong>
                <span>{chapter.callout.role}</span>
              </figcaption>
            </figure>
          )}

        </article>
      </div>
    </section>
  );
}

export default function App() {
  const pageRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;

    window.history.scrollRestoration = "manual";
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = previousScrollBehavior;

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useGSAP(
    () => {
      if (
        !balanceData.animations ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const openingTargets =
        pageRef.current?.querySelectorAll(
          [
            ".opening-title .eyebrow",
            ".opening-title h1",
            ".opening-statement > *",
            ".opening-index .index-label",
            ".opening-index nav a",
          ].join(","),
        ) ?? [];

      gsap.fromTo(
        openingTargets,
        { opacity: 0.65, y: 2 },
        {
          opacity: 1,
          y: 0,
          duration: 0.18,
          stagger: 0.025,
          ease: "power1.out",
          clearProps: "opacity,transform",
        },
      );

      const revealTargets = pageRef.current?.querySelectorAll<HTMLElement>(
        [
          ".context-heading",
          ".context-copy",
          ".chapter-masthead > div",
          ".chapter-deck > *",
          ".year-stat",
        ].join(","),
      );
      const revealTweens: gsap.core.Tween[] = [];

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            revealTweens.push(
              gsap.fromTo(
                entry.target,
                { opacity: 0.75, y: 2 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.18,
                  ease: "power1.out",
                  overwrite: "auto",
                  clearProps: "opacity,transform",
                },
              ),
            );
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );

      revealTargets?.forEach((target) => observer.observe(target));

      return () => {
        observer.disconnect();
        revealTweens.forEach((tween) => tween.kill());
      };
    },
    { scope: pageRef },
  );

  return (
    <main ref={pageRef} className={balanceData.animations ? "motion-on" : "motion-off"}>
      <section className="opening" id="inicio">
        <div className="opening-frame">
          <div className="opening-main">
            <div className="opening-hero">
              <div className="opening-title">
                <p className="eyebrow">Balance 2026 · Rendición de cuentas</p>
                <h1>
                  El efecto <span className="opening-title-highlight">Ruta N</span>
                  <br />
                  <span className="opening-title-location">en Medellín</span>
                </h1>
                <a
                  className="opening-download"
                  href="/balance-ruta-n-2026.pdf"
                  download="Balance-Ruta-N-2026.pdf"
                  aria-label="Descargar Balance Ruta N 2026 en PDF"
                >
                  <DownloadIcon />
                  <span>
                    Descargar <strong>Balance 2026</strong>
                  </span>
                </a>
              </div>
              <div className="opening-actions">
                <div className="opening-index" id="capitulos">
                  <span className="index-label">Seis capítulos. Una ciudad.</span>
                  <nav aria-label="Capítulos del balance">
                    {balanceData.chapters.map((chapter) => (
                      <a href={`#${chapter.id}`} key={chapter.id}>
                        <span>{chapter.number}</span>
                        <strong>{chapter.name}</strong>
                        <small>{chapter.kicker}</small>
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
            <div className="opening-statement">
              <span className="issue">Ruta N · Medellín</span>
              <p>
                Conectamos lo que la gente sabe con lo que la ciudad necesita para abrir nuevas y
                mejores oportunidades.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="context" id="contexto">
        <div className="context-heading">
          <p className="eyebrow">Medellín, distrito de conocimiento</p>
          <h2>Una ciudad que transforma conocimiento en&nbsp;oportunidades.</h2>
        </div>
        <div className="context-copy">
          <p>
            En dos años, el peso de la inversión en ciencia, tecnología e innovación casi se
            triplicó. Detrás de ese salto hay una vocación que tomó décadas construir y una red que
            trabaja en conjunto.
          </p>
          <div className="context-metric">
            <span>Inversión ACTI / PIB</span>
            <div>
              <p>
                <small>2023</small>
                <strong>1,13 %</strong>
              </p>
              <ArrowIcon direction="right" />
              <p>
                <small>2025</small>
                <strong>3,23 %</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="year-numbers" aria-labelledby="year-numbers-title">
        <header>
          <p className="eyebrow">Balance 2026</p>
          <h2 id="year-numbers-title">Las cifras del año</h2>
        </header>
        <div>
          {yearStats.map((stat, index) => (
            <article className="year-stat" key={stat.label}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <AnimatedStatValue value={stat.value} />
              <p>{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      {balanceData.chapters.map((chapter, index) => (
        <ChapterSection
          chapter={chapter}
          index={index}
          key={chapter.id}
        />
      ))}
    </main>
  );
}
