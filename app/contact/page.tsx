import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | North South Edu Consultancy",
  description:
    "Get in touch for student enquiries or institutional collaboration. Europe–Africa education relations.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-2xl">
        <h1 className="section-heading">Contact us</h1>
        <p className="mt-4 prose-custom text-lg">
          Whether you are a student interested in studying in Europe or an institution seeking collaboration, we would like to hear from you.
        </p>

        <form
          action="#"
          method="post"
          className="mt-10 space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
              I am
            </label>
            <select
              id="subject"
              name="subject"
              className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
            >
              <option value="student">A student interested in studying in Europe</option>
              <option value="institution">An institution / organisation seeking collaboration</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Tell us about your enquiry..."
            />
          </div>
          <button type="submit" className="btn-primary w-full md:w-auto">
            Send message
          </button>
        </form>

        <p className="mt-8 text-sm text-slate-500">
          We aim to respond to all enquiries promptly. For institutional partnership discussions, please mention your organisation and area of interest in your message.
        </p>
      </div>
    </div>
  );
}
