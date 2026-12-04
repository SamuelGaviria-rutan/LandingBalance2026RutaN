import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

type Chapter = {
  id: string;
  number: string;
  name: string;
  kicker: string;
  title: string;
  intro: string;
  theme: "aqua" | "lime" | "forest" | "black" | "yellow";
  lead: string;
  paragraphs: string[];
  stats: { value: string; label: string }[];
  callout?: { quote: string; author: string; role: string };
};

export const balanceData = {
  animations: true,
  year: "2026",
  chapters: [
    {
      id: "futumed",
      number: "01",
      name: "FutuMed",
      kicker: "Un laboratorio a cielo abierto",
      title: "El conocimiento se activa cuando responde a lo que la ciudad necesita.",
      intro:
        "FutuMed reúne a quienes viven los desafíos del territorio con quienes aportan conocimiento, tecnología y financiación para resolverlos.",
      theme: "aqua",
      lead: "Medellín convierte sus desafíos en proyectos colaborativos que pueden probarse en condiciones reales.",
      paragraphs: [
        "En el norte de Medellín conviven universidades, hospitales, centros de investigación, espacios culturales y los barrios que les dan vida. De esa cercanía nace FutuMed, la primera Zona de Tratamiento Especial del Distrito de Ciencia, Tecnología e Innovación.",
        "Allí, universidad, empresa, Estado y ciudadanía trabajan con una metodología creada por Ruta N para identificar, priorizar y resolver desafíos críticos. Lo que funciona en un barrio puede llevarse a otros territorios que comparten la misma pregunta.",
        "Las soluciones ya toman forma: monitoreo de aguas residuales para aprovechar su potencial energético, alternativas para residuos orgánicos, tecnologías para regenerar nervios periféricos y nuevas opciones de movilidad para personas con movilidad reducida.",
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
      id: "nuevas-formas-de-gobernar",
      number: "02",
      name: "Medellín también pone a prueba nuevas formas de gobernar",
      kicker: "GovTech",
      title: "La tecnología pública sirve cuando hace más sencilla la vida cotidiana.",
      intro:
        "Datos y herramientas digitales ayudan a Medellín a tomar mejores decisiones y a acercar sus servicios a cada persona.",
      theme: "lime",
      lead: "Una ciudad inteligente no es la que tiene más tecnología, sino la que mejor la usa para resolver problemas.",
      paragraphs: [
        "MDETODOS reúne información sobre más de 60 trámites de Medellín y utiliza inteligencia artificial para mostrar primero los servicios que mejor responden a las necesidades de cada persona. Así, incluso sin conocer el nombre de un trámite, es posible encontrar el siguiente paso.",
        "Esa misma mirada guía el POT dinámico. La herramienta cruza información sobre vías, servicios y condiciones del suelo para que los equipos del Distrito puedan anticipar qué implicaría el crecimiento de un barrio para quienes vivirán allí.",
        "GovTech pone la tecnología al servicio de preguntas concretas: cómo se mueve la gente, dónde harán falta servicios y cómo puede una persona relacionarse con la ciudad sin perderse en su estructura.",
      ],
      stats: [
        { value: "+60", label: "trámites reunidos en MDETODOS" },
        { value: "1", label: "mapa dinámico para orientar el crecimiento urbano" },
        { value: "24/7", label: "acceso digital a información para la ciudadanía" },
      ],
      callout: {
        quote:
          "Una ciudad inteligente no es necesariamente la que tiene más tecnología, sino la que mejor la utiliza para solucionar los problemas del día a día.",
        author: "Federico Gutiérrez",
        role: "Alcalde de Medellín",
      },
    },
    {
      id: "conexion-con-el-mundo",
      number: "03",
      name: "Medellín piensa en red global y actúa desde su territorio",
      kicker: "Habilitar la conexión con el mundo",
      title: "Medellín aprende del mundo y comparte con el mundo lo que sabe hacer.",
      intro:
        "Una red global pone conocimiento, cooperación y nuevas oportunidades al alcance de la ciudad y de América Latina.",
      theme: "forest",
      lead: "Cada conexión puede abrir una puerta distinta: aprender, contrastar una idea, llevar un caso local más lejos.",
      paragraphs: [
        "El Centro para la Cuarta Revolución Industrial de Medellín es el único de América Latina y de habla hispana en la red mundial del Foro Económico Mundial. Desde allí, Ruta N conecta capacidades locales con organizaciones como Google, NVIDIA, Visa y Salesforce.",
        "Con Google, 30.000 personas se formaron en inteligencia artificial y habilidades digitales. EstudIA llevó ese aprendizaje a 2.166 estudiantes de colegios públicos y fue destacado como caso de impacto por el Foro Económico Mundial.",
        "La conexión también funciona en sentido contrario. La experiencia del primer acueducto rural inteligente de Medellín llegó a Pioneering Places, una iniciativa en la que la ciudad comparte aprendizajes junto a Montreal, Nairobi y Utrecht.",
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
      kicker: "Negocios de alto impacto",
      title: "El ecosistema pasó de financiar ideas a financiar crecimiento.",
      intro:
        "2026 fue el mejor año en la historia del capital de riesgo y del crecimiento de startups en Medellín.",
      theme: "black",
      lead: "El reto ahora es convertir el récord en regla y hacer del crecimiento una capacidad permanente de ciudad.",
      paragraphs: [
        "En 2024, las startups de Medellín levantaron menos de USD 40 millones. En 2026, el capital levantado sumó USD 348 millones: más del doble que en 2025 y ocho veces el registro de dos años atrás.",
        "Medellín Venture Capital formó nuevos inversionistas, conectó capital local y multiplicó recursos. En dos años, la ciudad pasó de dos a más de diez vehículos de inversión y más de 35 fondos internacionales invierten activamente en Medellín.",
        "La conexión con clientes completa el recorrido. Medellín Next ha fortalecido a más de 150 startups y Venture Client abrió operaciones de grandes compañías para probar soluciones locales en condiciones reales.",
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
      kicker: "Talento · Gen N",
      title: "El futuro de Medellín está en la gente que se atreve a hacer una pregunta.",
      intro:
        "El Gen N aparece a cualquier edad: en quien aprende, emprende, investiga y pone su experiencia al servicio de una idea.",
      theme: "yellow",
      lead: "La innovación empieza en el colegio, crece en los barrios y se renueva durante toda la vida.",
      paragraphs: [
        "Generación Tech lleva al aula una pregunta cercana: ¿qué les gustaría cambiar del lugar donde viven? A partir de sus respuestas, niñas, niños y adolescentes aprenden a investigar, diseñar y probar ideas en equipo.",
        "Gen N reconoce a jóvenes que ya transforman sus territorios desde la ciencia, el arte, la tecnología, los negocios, el trabajo comunitario y la sostenibilidad. Más de 27.000 personas participaron en la votación de sus proyectos.",
        "Con Horizontes Senior, personas entre 45 y 75 años desarrollan habilidades digitales para la vida cotidiana, el emprendimiento y nuevas oportunidades laborales. La herramienta puede ser nueva; la experiencia que le da sentido lleva toda una vida.",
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
  ] satisfies Chapter[],
};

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

function ChapterSection({
  chapter,
  index,
  nextChapter,
}: {
  chapter: Chapter;
  index: number;
  nextChapter?: Chapter;
}) {
  const [primaryStat, ...secondaryStats] = chapter.stats;

  return (
    <section
      id={chapter.id}
      className={`chapter chapter--${chapter.theme} ${index % 2 ? "chapter--reverse" : ""}`}
    >
      <div className="chapter-opening">
        <div className="chapter-folio">
          <span>Capítulo {chapter.number}</span>
          <span>Balance {balanceData.year}</span>
        </div>
        <div className="chapter-masthead">
          <span className="chapter-letter" aria-hidden="true">
            N
          </span>
          <div>
            <p className="eyebrow">{chapter.kicker}</p>
            <h2 className={chapter.name.length > 24 ? "is-long" : undefined}>{chapter.name}</h2>
          </div>
        </div>
        <div className="chapter-deck">
          <p className="chapter-title">{chapter.title}</p>
          <div>
            <p>{chapter.intro}</p>
            <a href={`#${chapter.id}-historia`}>
              Leer capítulo <ArrowIcon />
            </a>
          </div>
        </div>
      </div>

      <div id={`${chapter.id}-historia`} className="chapter-story">
        <aside className="story-rail" aria-label={`Capítulo ${chapter.number}: ${chapter.name}`}>
          <span>{chapter.number}</span>
          <strong>{chapter.name}</strong>
          <span className="story-rail-line" aria-hidden="true" />
          <small>{chapter.kicker}</small>
        </aside>

        <div className="story-main">
          <div className="story-intro">
            <p className="eyebrow">La idea central</p>
            <h3>{chapter.lead}</h3>
          </div>

          <div className="story-body">
            {chapter.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="data-spread" aria-label={`Cifras clave de ${chapter.name}`}>
            <article className="data-primary">
              <span>En cifras</span>
              <strong>{primaryStat.value}</strong>
              <p>{primaryStat.label}</p>
            </article>
            <div className="data-secondary">
              {secondaryStats.map((stat) => (
                <article key={stat.label}>
                  <strong>{stat.value}</strong>
                  <p>{stat.label}</p>
                </article>
              ))}
            </div>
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

          {nextChapter && (
            <a className="next-chapter" href={`#${nextChapter.id}`}>
              <span>Siguiente capítulo</span>
              <strong>{nextChapter.name}</strong>
              <ArrowIcon direction="right" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const pageRef = useRef<HTMLElement>(null);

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
          ".story-intro",
          ".story-body",
          ".data-spread",
          ".chapter-quote",
          ".next-chapter",
          ".closing > *",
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
        <div className="opening-main">
          <div className="opening-title">
            <p className="eyebrow">Balance 2026 · Rendición de cuentas</p>
            <h1>
              El efecto Ruta N <span>en Medellín</span>
            </h1>
          </div>
          <div className="opening-statement">
            <span className="issue">Ruta N · Medellín</span>
            <p>
              Conectamos lo que la gente sabe con lo que la ciudad necesita para abrir nuevas y
              mejores oportunidades.
            </p>
            <a href="#contexto">
              Comenzar a leer <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="opening-index" id="capitulos">
          <span className="index-label">Cinco historias. Una ciudad.</span>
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
      </section>

      <section className="context" id="contexto">
        <div className="context-heading">
          <p className="eyebrow">Medellín, distrito de conocimiento</p>
          <h2>Una ciudad que transforma conocimiento en oportunidades.</h2>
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

      {balanceData.chapters.map((chapter, index) => (
        <ChapterSection
          chapter={chapter}
          index={index}
          nextChapter={balanceData.chapters[index + 1]}
          key={chapter.id}
        />
      ))}

      <section className="closing">
        <div>
          <p className="eyebrow">El efecto Ruta N</p>
          <h2>Cuando el conocimiento se conecta, Medellín avanza.</h2>
          <a href="#inicio">
            Volver al inicio <ArrowIcon direction="up" />
          </a>
        </div>
        <p>Balance 2026 · Ruta N · Medellín</p>
      </section>
    </main>
  );
}
