import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | North South Edu Consultancy",
  description:
    "North South Edu Consultancy advances quality education relations between Europe and Africa for students and institutions.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
      <div className="max-w-3xl">
        <h1 className="section-heading">About North South Edu Consultancy</h1>
        <p className="mt-6 prose-custom text-lg">
          North South Education Consultants is an education consultancy firm established to advance the highest quality independent educational consulting to students and education stakeholders seeking skilled and ethical therapeutic guidance and enhanced professional development while fostering career satisfaction.
        </p>
        <p className="mt-4 prose-custom">
          We strive to create opportunities for those who have genuine aspiration and are seeking excellent quality in tuition, student services, qualifications and career prospects post qualification, working in the best interest of both students and our partner universities and colleges. Be it in the major Finland universities or renowned Northern Europe institutions of higher learning, our clients and their success stories have always been a matter of gratification for us.
        </p>
        <p className="mt-4 prose-custom">
          We continue providing inclusive, competent and professional support to the student community and partner educational institutions. Our objective remains advancing high standard of professionalism, performance and quality to establish exemplary excellence in higher education, and work together with prospective students and overseas colleges, universities and associate organizations.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl bg-warm/30 p-8">
          <h2 className="font-display text-xl font-semibold text-primary">
            Our focus
          </h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li>• Finland and Northern Europe higher education</li>
            <li>• Student success and career satisfaction</li>
            <li>• Ethical partnerships with universities and colleges</li>
            <li>• Inclusivity and professional excellence</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-warm/30 p-8">
          <h2 className="font-display text-xl font-semibold text-primary">
            Our commitment
          </h2>
          <p className="mt-4 prose-custom">
            We work in the best interest of both students and our partner institutions, with a commitment to quality, transparency and long-term success. Your aspirations and our partners’ standards are at the centre of what we do.
          </p>
        </div>
      </div>

      <div className="mt-14 text-center">
        <Link href="/contact" className="btn-primary">
          Contact us
        </Link>
      </div>
    </div>
  );
}
