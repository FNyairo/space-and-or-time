import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-warm/50 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-primary">
              North South Edu Consultancy
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Advancing quality education relations and support between Europe and Africa.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">Quick links</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li><Link href="/services" className="hover:text-primary">Services</Link></li>
              <li><Link href="/about" className="hover:text-primary">About</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">Connect</p>
            <p className="mt-2 text-sm text-slate-600">
              <Link href="/contact" className="text-accent hover:underline">Get in touch</Link> for student enquiries or institutional collaboration.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} North South Edu Consultancy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
