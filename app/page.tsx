import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-dark to-primary">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.04\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Education relations between Europe and Africa
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            North South Edu Consultancy provides independent educational consulting for students and institutions—supporting study in Europe, institutional collaboration, and career success.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-accent">
              Get in touch
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-lg border-2 border-white/60 bg-white/10 px-6 py-3 font-medium text-white backdrop-blur hover:bg-white/20"
            >
              Our services
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2 className="section-heading">Our mission</h2>
        <div className="mt-6 space-y-4 prose-custom max-w-3xl text-lg">
          <p>
            North South Education Consultants is an education consultancy firm established to advance the highest quality independent educational consulting to students and education stakeholders seeking skilled and ethical therapeutic guidance and enhanced professional development while fostering career satisfaction.
          </p>
          <p>
            We strive to create opportunities for those who have genuine aspiration and are seeking excellent quality in tuition, student services, qualifications and career prospects post qualification, working in the best interest of both students and our partner universities and colleges. Be it in the major Finland universities or renowned Northern Europe institutions of higher learning, our clients and their success stories have always been a matter of gratification for us.
          </p>
          <p>
            We continue providing inclusive, competent and professional support to the student community and partner educational institutions. Our objective remains advancing high standard of professionalism, performance and quality to establish exemplary excellence in higher education, and work together with prospective students and overseas colleges, universities and associate organizations.
          </p>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-warm/30 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="section-heading text-center">Who we serve</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center prose-custom">
            We work with students and institutions alike, building bridges between aspiration and opportunity.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-warm bg-white p-8 shadow-sm">
              <div className="text-3xl font-display font-semibold text-primary">
                Students
              </div>
              <p className="mt-3 prose-custom">
                Prospective students interested in studying in Europe—especially in Finland and Northern Europe—who want expert guidance on university selection, placement, career counselling, and practical support with accommodation and travel.
              </p>
              <Link href="/contact" className="mt-4 inline-block text-accent font-medium hover:underline">
                Start your journey →
              </Link>
            </div>
            <div className="rounded-2xl border border-warm bg-white p-8 shadow-sm">
              <div className="text-3xl font-display font-semibold text-primary">
                Institutions
              </div>
              <p className="mt-3 prose-custom">
                Universities, colleges and associate organizations seeking ethical partnerships, educational project management, teacher and student exchange programmes, benchmarking, and intensive educator training.
              </p>
              <Link href="/contact" className="mt-4 inline-block text-accent font-medium hover:underline">
                Explore collaboration →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2 className="section-heading">Our services</h2>
        <p className="mt-4 max-w-2xl prose-custom">
          From higher education advisory to accommodation and travel support, we offer end-to-end services for students and institutions.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Higher education advisory & liaison",
            "Educational project management",
            "University selection and placement",
            "Career counselling",
            "Teacher and student exchange visits and benchmarking",
            "Accommodation and travel booking assistance",
            "Intensive Educator Training (short courses)",
          ].map((service) => (
            <li
              key={service}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/50 p-4"
            >
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span className="text-slate-700">{service}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link href="/services" className="btn-primary">
            View all services
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
            Ready to take the next step?
          </h2>
          <p className="mt-4 text-white/90">
            Whether you are a student aiming for Europe or an institution looking for a trusted partner, we are here to help.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-medium text-primary hover:bg-accent-light"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
