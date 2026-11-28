import Image from "next/image";
import { AboutSection, CapabilitiesSection, ContactSection, QualitySection, SectorsSection } from "../components/BriefSections";
import { AboutDetails, CapabilitiesDetails, QualityDetails, SectorsDetails } from "../components/DirectoryContent";
import { AircraftCarousel } from "../components/AircraftCarousel";
import { CompanyLogo } from "../components/CompanyLogo";
import { DirectoryButton, SiteInteractions } from "../components/SiteInteractions";

const navigation = [
  ["About", "about-brief"],
  ["Capabilities", "capabilities-brief"],
  ["Quality", "quality-brief"],
  ["Sectors", "sectors-brief"],
  ["Customers", "clients-brief"],
  ["Contact", "contact-brief"],
];

const customers = [
  { name: "HAL", description: "Hindustan Aeronautics Limited", logo: "hal", width: 246, height: 95 },
  { name: "NAL", description: "National Aerospace Laboratories", logo: "nal", width: 314, height: 300 },
  { name: "BEML", description: "BEML Limited", logo: "beml-color", width: 131, height: 73 },
  { name: "ISRO", description: "Indian Space Research Organisation", logo: "isro", width: 295, height: 281 },
  { name: "DRDO", description: "Defence Research and Development Organisation", logo: "drdo", width: 300, height: 300 },
  { name: "Private sector", description: "Tier-1 and private companies" },
];

function Header() {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-brand-border bg-white/95 backdrop-blur-md">
      <div className="site-container flex min-h-18 flex-wrap items-center justify-between gap-x-5 gap-y-2 py-3 lg:flex-nowrap">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <CompanyLogo />
          <a href="#overview" className="min-w-0 leading-tight focus-visible:outline-brand-blue">
            <span className="block font-display text-sm font-extrabold tracking-tight whitespace-nowrap text-brand-navy min-[380px]:text-base sm:text-lg">
              AAGNYA <span className="text-brand-deepBlue">Q&amp;PRO LLP</span>
            </span>
            <span className="mt-0.5 hidden text-xs font-semibold tracking-wide text-brand-muted sm:block">Engineering, Quality &amp; Sourcing</span>
          </a>
        </div>
        <nav className="order-last -mb-3 flex w-full min-w-0 shrink-0 items-center gap-5 overflow-x-auto border-t border-brand-borderLight px-1 text-sm font-semibold whitespace-nowrap text-slate-600 sm:gap-6 lg:order-0 lg:mb-0 lg:w-auto lg:shrink lg:gap-5 lg:border-0" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="py-2.5 hover:text-brand-deepBlue">{label}</a>
          ))}
        </nav>
        <DirectoryButton className="button button-dark min-h-10 shrink-0 px-3 sm:px-4" tab="capabilities">
          <span className="sm:hidden">Explore</span><span className="hidden sm:inline">Explore details</span>
        </DirectoryButton>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="overview" className="hero-surface border-b border-slate-800 text-white">
      <div className="site-container grid items-center gap-9 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1fr_1.13fr] lg:py-22">
        <div className="min-w-0">
          <p className="hero-eyebrow mb-4 text-sm font-bold tracking-[0.18em] text-sky-300 uppercase"><span aria-hidden="true" /> Aerospace engineering / Bengaluru, India</p>
          <h1 className="max-w-xl font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl xl:text-[3.6rem]">
            Precision on the ground.<br /><span className="text-sky-300">Possibility in the skies.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 lg:text-lg">
            AAGNYA Q&amp;PRO LLP designs and develops Ground Handling Equipment (GHE) and Ground Support Equipment (GSE) with integrated automation. We are a Tier-1 manufacturing partner for Hindustan Aeronautics Limited (HAL).
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <DirectoryButton tab="capabilities" className="button bg-sky-300 text-brand-navy hover:bg-sky-200">Browse capabilities</DirectoryButton>
            <DirectoryButton tab="contact" className="button border border-white/25 bg-white/6 text-white hover:bg-white/12">Request project inquiry</DirectoryButton>
          </div>
          <p className="mt-7 border-t border-white/15 pt-5 text-sm leading-relaxed text-slate-300">Open to strategic joint ventures and industrial collaborations.</p>
          <dl className="hero-specs">
            <div><dt>01 / ENGINEERING</dt><dd>GHE &amp; GSE</dd></div>
            <div><dt>02 / INTEGRATION</dt><dd>Industry 4.0</dd></div>
            <div><dt>03 / EXECUTION</dt><dd>Tier-1 partner</dd></div>
          </dl>
        </div>
        <AircraftCarousel />
      </div>
    </section>
  );
}

function Customers() {
  return (
    <section id="clients-brief" className="border-b border-brand-border bg-white py-16 sm:py-22" aria-labelledby="customers-title">
      <div className="site-container">
        <p className="section-kicker">01 / INDUSTRY CONNECTIONS</p>
        <h2 id="customers-title" className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">Customers &amp; partners</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-muted">
          Precision engineering, fabrication coordination, and quality support for aerospace and industrial organizations in India.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {customers.map(({ name, description, logo, width, height }) => (
            <li key={name} className="flex min-w-0 flex-col items-center rounded-2xl border border-brand-border bg-white px-3 py-5 text-center shadow-subtle grayscale transition-[filter,scale] duration-500 ease-out hover:grayscale-0 motion-safe:hover:scale-105 motion-reduce:transition-none sm:px-4">
              <div className="flex h-18 w-full items-center justify-center pb-2">
                {logo ? (
                  <Image src={`/logos/${logo}.webp`} alt="" width={width} height={height} className="h-auto max-h-15 w-auto max-w-[min(100%,8rem)] object-contain" />
                ) : (
                  <svg aria-hidden="true" className="size-11 text-brand-deepBlue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
                  </svg>
                )}
              </div>
              <h3 className="font-display text-base font-bold text-brand-navy">{name}</h3>
              <p className="mt-1 text-xs leading-snug text-brand-muted">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-blue-950 bg-brand-navy py-9 text-slate-300">
      <div className="site-container flex flex-wrap items-center justify-between gap-x-8 gap-y-5 text-sm">
        <div>
          <a href="#overview" className="font-display font-bold text-white">AAGNYA Q&amp;PRO LLP</a>
          <p className="mt-1">Bengaluru, Karnataka, India</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a className="font-semibold text-sky-200 hover:underline" href="mailto:sales@aagnya.co.in">sales@aagnya.co.in</a>
        </div>
        <p className="w-full border-t border-white/15 pt-4 text-xs text-slate-300">&copy; {new Date().getFullYear()} AAGNYA Q&amp;PRO LLP. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function Home() {
  const panels = {
    capabilities: <CapabilitiesDetails />,
    quality: <QualityDetails />,
    sectors: <SectorsDetails />,
    about: <AboutDetails />,
  };

  return (
    <SiteInteractions panels={panels}>
      <a className="fixed top-2 left-2 z-50 -translate-y-20 rounded-lg bg-brand-navy px-4 py-2 text-white focus:translate-y-0" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Customers />
        <AboutSection />
        <CapabilitiesSection />
        <QualitySection />
        <SectorsSection />
        <ContactSection />
      </main>
      <Footer />
    </SiteInteractions>
  );
}
