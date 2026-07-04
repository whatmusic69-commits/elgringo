"use client";

import { Building2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { type Language, translations } from "@/data/i18n";

const contactsCopy = {
  lv: {
    eyebrow: "Kontakti",
    title: "Sazinies ar El Gringo",
    lead:
      "Ja vēlies precizēt produktu pieejamību, piegādi vai veikala apmeklējumu, raksti vai zvani mums. Atbildēsim pēc iespējas ātrāk darba laikā.",
    contactsTitle: "Kontakti",
    company: "GRINGO sia",
    phone: "+371 2658 65 60",
    email: "elgringoveikals@gmail.com",
    address: "Tallinas šoseja 72, Baltezers, Ādažu nov. Latvija",
    detailsTitle: "Rekvizīti",
    regNumber: "Reģ. nr.: 40103470565",
    legalName: "Sia GRINGO",
    account: "Konts: LV51HABA0551045727130",
    formTitle: "Kontaktu forma",
    formText: "Jūs varat sazināties ar mums, aizpildot šo kontaktu formu.",
    name: "Vārds *",
    emailLabel: "E-pasts *",
    phoneLabel: "Tālrunis",
    message: "Ziņojums *",
    submit: "Nosūtīt ziņojumu"
  },
  en: {
    eyebrow: "Contacts",
    title: "Get in touch with El Gringo",
    lead:
      "If you want to check product availability, delivery details or store visits, write or call us. We will reply as soon as possible during working hours.",
    contactsTitle: "Contacts",
    company: "GRINGO sia",
    phone: "+371 2658 65 60",
    email: "elgringoveikals@gmail.com",
    address: "Tallinas šoseja 72, Baltezers, Ādažu nov. Latvija",
    detailsTitle: "Company details",
    regNumber: "Reg. no.: 40103470565",
    legalName: "Sia GRINGO",
    account: "Account: LV51HABA0551045727130",
    formTitle: "Contact form",
    formText: "You can contact us by filling in this form.",
    name: "Name *",
    emailLabel: "Email *",
    phoneLabel: "Phone",
    message: "Message *",
    submit: "Send message"
  }
};

export function ContactsClient() {
  const [language, setLanguage] = useState<Language>("lv");
  const copy = translations[language];
  const contacts = contactsCopy[language];

  return (
    <main className="min-h-screen bg-gringo-dark">
      <Header copy={copy} language={language} onLanguageChange={setLanguage} />

      <section className="hero-texture shelf-lines relative overflow-hidden pt-32 text-gringo-cream md:pt-36">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_54%,rgba(243,234,220,0.08)_54%_55%,transparent_55%)]" />
        <div className="container-shell relative z-10 grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 border-l-4 border-gringo-red-orange bg-white/7 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-gringo-gold">
              {contacts.eyebrow}
            </div>
            <h1 className="display-heading max-w-2xl text-[3rem] font-bold leading-[1.08] text-gringo-cream sm:text-[4.2rem] lg:text-[5rem]">
              {contacts.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-gringo-cream/76">{contacts.lead}</p>
          </div>

          <div className="grid gap-4">
            <ContactLine icon={Building2} label={contacts.contactsTitle} value={contacts.company} />
            <ContactLine icon={Phone} label="Phone" value={contacts.phone} href={`tel:${contacts.phone.replace(/\s/g, "")}`} />
            <ContactLine icon={Mail} label="Email" value={contacts.email} href={`mailto:${contacts.email}`} />
            <ContactLine icon={MapPin} label="Address" value={contacts.address} />
          </div>
        </div>
      </section>

      <section className="cream-section py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.82fr_1fr]">
          <div>
            <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
              {contacts.detailsTitle}
            </h2>
            <div className="mt-8 rounded-[1.25rem] bg-gringo-dark p-7 text-gringo-cream shadow-warm-xl">
              <p className="text-base font-bold text-gringo-cream">{contacts.regNumber}</p>
              <p className="mt-4 text-base text-gringo-cream/70">{contacts.legalName}</p>
              <p className="mt-2 break-words text-base text-gringo-cream/70">{contacts.account}</p>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-gringo-dark p-7 text-gringo-cream shadow-warm-xl md:p-9">
            <h2 className="display-heading text-4xl font-bold leading-none md:text-5xl">{contacts.formTitle}</h2>
            <p className="mt-4 text-sm leading-6 text-gringo-cream/62">{contacts.formText}</p>
            <form className="mt-8 grid gap-4">
              <ContactInput label={contacts.name} name="name" required />
              <ContactInput label={contacts.emailLabel} name="email" type="email" required />
              <ContactInput label={contacts.phoneLabel} name="phone" type="tel" />
              <label className="grid gap-2">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-gringo-gold">{contacts.message}</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="min-h-36 resize-y rounded-2xl border border-white/12 bg-white/7 px-4 py-3 text-sm text-gringo-cream outline-none transition placeholder:text-gringo-cream/30 focus:border-gringo-gold"
                />
              </label>
              <button
                type="button"
                className="mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-7 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange"
              >
                {contacts.submit} <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer copy={copy.footer} />
    </main>
  );
}

function ContactLine({
  icon: Icon,
  label,
  value,
  href
}: {
  icon: typeof Building2;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gringo-gold/13 text-gringo-gold">
        <Icon size={22} />
      </span>
      <span>
        <span className="block text-xs font-black uppercase tracking-[0.18em] text-gringo-gold">{label}</span>
        <span className="mt-1 block text-base font-semibold leading-6 text-gringo-cream/76">{value}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="flex gap-4 rounded-[1.25rem] border border-white/10 bg-white/5 p-5 transition hover:border-gringo-gold/50">
        {content}
      </a>
    );
  }

  return <div className="flex gap-4 rounded-[1.25rem] border border-white/10 bg-white/5 p-5">{content}</div>;
}

function ContactInput({
  label,
  name,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-black uppercase tracking-[0.16em] text-gringo-gold">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="h-12 rounded-full border border-white/12 bg-white/7 px-4 text-sm text-gringo-cream outline-none transition placeholder:text-gringo-cream/30 focus:border-gringo-gold"
      />
    </label>
  );
}
