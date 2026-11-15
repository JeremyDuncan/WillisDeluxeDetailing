import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import { business, intro, promise } from "../data/site";
import { heroImage, services } from "../data/services";
import useOpenNow from "../hooks/useOpenNow";

const highlights = [
  {
    icon: Sparkles,
    title: "Showroom finish",
    copy: "Hand wash, clay bar, polish and ceramic protection applied with care, not conveyor belts.",
  },
  {
    icon: BadgeCheck,
    title: "Satisfaction guaranteed",
    copy: "If you are not satisfied, tell us and we will do whatever we can to make it right.",
  },
  {
    icon: Clock,
    title: "Deluxe in 2-3 hours",
    copy: "Our full Deluxe Detail is a same-day service. Appointments or drop-off recommended.",
  },
];

export default function Home() {
  const { isOpen, status } = useOpenNow();

  return (
    <>
      <Seo
        title="Willis Deluxe Detailing | Auto Detailing in Dallas, GA"
        description={business.shortDescription}
      />

      {/* ------------------------------- Hero ------------------------------- */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <span className="eyebrow">Dallas, Georgia</span>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              Great detailing.
              <span className="block bg-gradient-to-r from-accent-glow via-accent to-accent-deep bg-clip-text text-transparent">
                Quality results.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={business.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {business.phone}
              </a>
              <Link to="/pricing" className="btn-ghost">
                View pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOpen
                      ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                      : "bg-slate-600"
                  }`}
                />
                {status}
              </span>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 transition hover:text-accent"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {business.address.street}, {business.address.city}, {business.address.state}
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl"
                aria-hidden="true"
              />
              <img
                src={heroImage}
                alt="Freshly detailed vehicle at Willis Deluxe Detailing"
                className="relative w-full rounded-3xl border border-white/10 object-cover shadow-lift"
                loading="eager"
              />
              {/* Scrim ties the bright daylight photo into the dark theme */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-t from-obsidian/55 via-transparent to-transparent ring-1 ring-inset ring-white/10"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------- Highlights ---------------------------- */}
      <section className="container-page py-8 lg:py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <div className="panel h-full p-7 transition duration-300 hover:border-accent/30 hover:shadow-glow">
                <item.icon className="h-7 w-7 text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ----------------------------- Services ----------------------------- */}
      <section className="container-page py-14 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Built around your vehicle
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 90}>
              <article className="group panel h-full overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.eyebrow} - ${service.title}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="eyebrow">{service.eyebrow}</span>
                  <h3 className="mt-2 text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10">
            <Link to="/services" className="btn-ghost">
              All services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ----------------------------- Promise ------------------------------ */}
      <section className="container-page pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-elevated to-surface p-9 sm:p-14">
            <div
              className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative max-w-3xl">
              <span className="eyebrow">Our promise</span>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">To you</h2>
              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                {promise}
              </p>
              <Link to="/visit" className="btn-primary mt-9">
                Visit us today
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
