import { useState } from "react";
import { Seo } from "@/components/Seo";
import { Mail, MapPin } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Seo
        title="Contact Us"
        description="Get in touch with the PeptideCalc team with questions, feedback, or partnership inquiries."
        keywords={["contact peptide calculator", "peptide calc support"]}
        path="/contact"
      />

      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">Contact Us</h1>
      <p className="mt-3 text-base text-black/60">
        Have a question about the calculator, spotted an error, or want to suggest a peptide to
        add? Send us a message below.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          {submitted ? (
            <div className="rounded-2xl border border-black/10 bg-[#f7f8fb] p-6" data-testid="text-contact-success">
              <h2 className="text-lg font-bold text-black">Thanks for reaching out!</h2>
              <p className="mt-2 text-sm text-black/60">
                We've received your message and will get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-black" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-testid="input-contact-name"
                  className="mt-1 w-full rounded-xl border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-black" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-contact-email"
                  className="mt-1 w-full rounded-xl border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-black" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  data-testid="input-contact-message"
                  className="mt-1 w-full rounded-xl border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-black resize-none"
                />
              </div>
              <button
                type="submit"
                data-testid="button-contact-submit"
                className="rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/85 transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-black/50 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-black">Email</p>
              <p className="text-sm text-black/60">support@peptidecalc.example</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-black/50 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-black">Location</p>
              <p className="text-sm text-black/60">Remote-first research resource</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
