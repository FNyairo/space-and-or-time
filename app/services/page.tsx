import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | North South Edu Consultancy",
  description:
    "Higher education advisory, university placement, career counselling, exchange programmes, and more. Education relations between Europe and Africa.",
};

const services = [
  {
    title: "Higher education advisory & liaison",
    description:
      "Expert guidance and liaison between students or institutions and European higher education systems. We help navigate requirements, applications, and partnerships with a focus on Finland and Northern Europe.",
  },
  {
    title: "Educational project management",
    description:
      "End-to-end management of educational projects: curriculum development, partnership programmes, and institutional initiatives that support quality and excellence in higher education.",
  },
  {
    title: "University selection and placement",
    description:
      "Personalised support in choosing the right university or college—matching your goals, qualifications and preferences with programmes at major Finnish and Northern European institutions.",
  },
  {
    title: "Career counselling",
    description:
      "Skilled and ethical career guidance to help you make informed decisions about study paths and post-qualification prospects, fostering long-term career satisfaction.",
  },
  {
    title: "Teacher and student exchange visits and benchmarking",
    description:
      "Facilitation of exchange programmes and benchmarking visits for teachers and students, strengthening ties between institutions and sharing best practice across borders.",
  },
  {
    title: "Accommodation and travel booking assistance",
    description:
      "Practical support with accommodation and travel arrangements so you can focus on your studies and stay, with reliable booking assistance tailored to your destination.",
  },
  {
    title: "Intensive Educator Training (short courses)",
    description:
      "Short, intensive training courses for educators—designed to enhance professional development and teaching practice in line with international standards.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
      <div className="max-w-2xl">
        <h1 className="section-heading">Our services</h1>
        <p className="mt-4 prose-custom text-lg">
          We offer a full range of education relations and support services for students and institutions between Europe and Africa.
        </p>
      </div>
      <ul className="mt-12 space-y-10">
        {services.map((service, index) => (
          <li
            key={service.title}
            className="flex gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
              {index + 1}
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-primary md:text-2xl">
                {service.title}
              </h2>
              <p className="mt-3 prose-custom">{service.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-14 text-center">
        <p className="text-slate-600">Interested in one or more of these services?</p>
        <Link href="/contact" className="btn-primary mt-4">
          Get in touch
        </Link>
      </div>
    </div>
  );
}
