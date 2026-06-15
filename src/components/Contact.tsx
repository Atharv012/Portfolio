import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Send } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { sendToDiscord } from "@/lib/api/contact"; 

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  message: z.string().trim().min(10, "Message is too short").max(1000),
  captchaToken: z.string().min(1, "Please complete the CAPTCHA verification"),
});

const socialLinks = [
  {
    Icon: Github,
    href: "https://github.com/Atharv012",
  },
  {
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/atharv_chawra?subAction=FOLLOW",
  },
  {
    Icon: Instagram,
    href: "https://instagram.com/at.harv_ra",
  },
];

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    const scriptId = "cloudflare-turnstile-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    (window as any).onloadTurnstileCallback = () => {
      renderWidget();
    };

    if ((window as any).turnstile) {
      renderWidget();
    }

    function renderWidget() {
      if (turnstileRef.current && (window as any).turnstile && !widgetIdRef.current) {
        widgetIdRef.current = (window as any).turnstile.render(turnstileRef.current, {
          sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY || "1x00000000000000000000AA",
          callback: (token: string) => {
            setCaptchaToken(token);
          },
          "expired-callback": () => {
            setCaptchaToken(null);
          },
          "error-callback": () => {
            setCaptchaToken(null);
          },
        });
      }
    }

    return () => {
      if ((window as any).turnstile && widgetIdRef.current) {
        try {
          (window as any).turnstile.remove(widgetIdRef.current);
        } catch (e) {
          console.error(e);
        }
        widgetIdRef.current = null;
      }
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!captchaToken) {
      toast.error("Please complete the CAPTCHA verification.");
      return;
    }

    const fd = new FormData(e.currentTarget);
    const rawData = {
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
      captchaToken,
    };

    const parsed = schema.safeParse(rawData);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    setLoading(true);
    try {
      await sendToDiscord({ data: parsed.data });
      toast.success("Message sent successfully! I'll reply within 24h.");
      (e.target as HTMLFormElement).reset();
      
      // Reset Turnstile token for next submission
      if ((window as any).turnstile && widgetIdRef.current) {
        (window as any).turnstile.reset(widgetIdRef.current);
      }
      setCaptchaToken(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold md:text-6xl"
            >
              Get in touch <span className="italic font-light">with us</span>
            </motion.h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Have a project in mind, a role to fill, or just want to say hello? My inbox is
              always open.
            </p>

            <div className="mt-10 space-y-4">
              {[
                { icon: Mail, label: "quadquor.at@gmail.com" },
                { icon: Phone, label: "+91 8770181847" },
                { icon: MapPin, label: "Narmadapuram, India" },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-foreground text-background">
                    <row.icon className="h-4 w-4" />
                  </div>
                  <span className="text-base">{row.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Quick links</p>
              <div className="mt-4 flex items-center gap-3">
                {socialLinks.map(({Icon, href}, idx) => (
                  <a 
                    key={idx}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full border border-foreground/10 bg-card transition hover:-translate-y-0.5 hover:border-foreground/40"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="rounded-3xl border border-foreground/10 bg-card p-7 md:p-10"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="space-y-5">
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Your name</label>
                <input
                  name="name"
                  required
                  maxLength={80}
                  className="mt-2 w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground/40"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Your email</label>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  className="mt-2 w-full rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground/40"
                  placeholder="jane@studio.com"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Your message</label>
                <textarea
                  name="message"
                  required
                  maxLength={1000}
                  rows={5}
                  className="mt-2 w-full resize-none rounded-xl border border-foreground/10 bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground/40"
                  placeholder="Tell me about your project…"
                />
              </div>
              <div className="flex justify-center py-1 min-h-[65px]">
                <div ref={turnstileRef} />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-4 text-sm font-medium text-background transition hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Sending…" : "Send Message"}
                <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}