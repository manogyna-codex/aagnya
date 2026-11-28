import { DirectoryButton } from "./SiteInteractions";


export function AboutSection() {
  return (
    <section id="about-brief" className="py-16 sm:py-22 bg-white border-b border-brand-border">
      <div className="site-container">

        <div className="max-w-3xl mb-10">
          <span className="section-kicker text-brand-deepBlue text-sm font-bold uppercase tracking-wider block mb-1">02 / COMPANY PROFILE</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy">
            Commitment to Quality &amp; Precision Execution
          </h2>
          <p className="mt-3 text-brand-muted text-base leading-relaxed">
            Located in Bengaluru, <strong>AAGNYA Q&amp;PRO LLP</strong> bridges engineering design, shop-floor manufacturing, and uncompromising quality assurance. We collaborate directly with client engineering and procurement teams to deliver transparent execution, strict drawing adherence, and verified physical conformity. Backed by deep domain expertise in aerospace ground support infrastructure and industrial process systems, our team ensures every assembly meets rigorous operational, safety, and dimensional standards from concept through final dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <h3 className="font-display font-semibold text-base text-brand-navy mb-1.5">Uncompromising Quality</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Standardized inspection protocols and thorough verification at every manufacturing checkpoint.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <h3 className="font-display font-semibold text-base text-brand-navy mb-1.5">Integrity &amp; Transparency</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Accurate documentation, honest non-conformance reporting, and complete supplier visibility.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <h3 className="font-display font-semibold text-base text-brand-navy mb-1.5">Operational Agility</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Responsive turnaround on technical queries, drawing assessments, and inspection releases.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <h3 className="font-display font-semibold text-base text-brand-navy mb-1.5">Customer Centricity</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Tailoring manufacturing supervision directly to the client's engineering and quality needs.
            </p>
          </div>

        </div>

        <div className="mt-6 text-right">
          <DirectoryButton tab="about" className="text-sm font-semibold text-brand-blue hover:text-brand-deepBlue inline-flex items-center space-x-1">
            <span>Read full company profile &amp; mission</span>

          </DirectoryButton>
        </div>

      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section id="capabilities-brief" className="py-16 sm:py-22 bg-brand-bgLight border-b border-brand-border">
      <div className="site-container">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
          <div className="max-w-2xl">
            <span className="section-kicker text-brand-deepBlue text-sm font-bold uppercase tracking-wider block mb-1">03 / ENGINEERING CAPABILITIES</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy">
              Comprehensive Engineering &amp; Sourcing Services
            </h2>
            <p className="mt-2 text-brand-muted text-base">
              Six disciplines cover engineering, manufacturing, inspection, and supplier coordination.
            </p>
          </div>
          <DirectoryButton tab="capabilities" className="mt-3 sm:mt-0 text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap">
            View all capabilities
          </DirectoryButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          <div className="bg-white rounded-2xl p-5 border border-brand-border shadow-subtle hover:border-brand-blue transition-all flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-semibold text-brand-blue mb-1">01 &bull; MANUFACTURING</div>
              <h3 className="font-display font-bold text-lg text-brand-navy mb-2">Engineering &amp; Manufacturing</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">
                Precision machining, fabrication, sheet metal work, and integrated mechanical assemblies.
              </p>
            </div>
            <DirectoryButton tab="capabilities" item={0} className="text-xs font-semibold text-brand-blue hover:text-brand-deepBlue text-left flex items-center space-x-1 pt-3 border-t border-slate-100">
              <span>View Full Details</span>
            </DirectoryButton>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-brand-border shadow-subtle hover:border-brand-blue transition-all flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-semibold text-brand-blue mb-1">02 &bull; GOVERNANCE</div>
              <h3 className="font-display font-bold text-lg text-brand-navy mb-2">Project Management</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">
                Structured planning, scheduling, vendor coordination, timeline tracking, and active risk mitigation.
              </p>
            </div>
            <DirectoryButton tab="capabilities" item={1} className="text-xs font-semibold text-brand-blue hover:text-brand-deepBlue text-left flex items-center space-x-1 pt-3 border-t border-slate-100">
              <span>View Full Details</span>
            </DirectoryButton>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-brand-border shadow-subtle hover:border-brand-blue transition-all flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-semibold text-brand-blue mb-1">03 &bull; DESIGN</div>
              <h3 className="font-display font-bold text-lg text-brand-navy mb-2">Product Development</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">
                Concept engineering, Design for Manufacturability (DFM), and production engineering support.
              </p>
            </div>
            <DirectoryButton tab="capabilities" item={2} className="text-xs font-semibold text-brand-blue hover:text-brand-deepBlue text-left flex items-center space-x-1 pt-3 border-t border-slate-100">
              <span>View Full Details</span>
            </DirectoryButton>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-brand-border shadow-subtle hover:border-brand-blue transition-all flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-semibold text-brand-blue mb-1">04 &bull; SOURCING</div>
              <h3 className="font-display font-bold text-lg text-brand-navy mb-2">Trading &amp; Supply</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">
                Strategic procurement, certified vendor identification, raw material logistics, and dependable delivery.
              </p>
            </div>
            <DirectoryButton tab="capabilities" item={3} className="text-xs font-semibold text-brand-blue hover:text-brand-deepBlue text-left flex items-center space-x-1 pt-3 border-t border-slate-100">
              <span>View Full Details</span>
            </DirectoryButton>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-brand-border shadow-subtle hover:border-brand-blue transition-all flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-semibold text-brand-blue mb-1">05 &bull; INSPECTION</div>
              <h3 className="font-display font-bold text-lg text-brand-navy mb-2">Quality Assurance</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">
                Inward material checks, in-process monitoring, final dimensional inspection, and comprehensive test documentation.
              </p>
            </div>
            <DirectoryButton tab="capabilities" item={4} className="text-xs font-semibold text-brand-blue hover:text-brand-deepBlue text-left flex items-center space-x-1 pt-3 border-t border-slate-100">
              <span>View Full Details</span>
            </DirectoryButton>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-brand-border shadow-subtle hover:border-brand-blue transition-all flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-semibold text-brand-blue mb-1">06 &bull; OPTIMIZATION</div>
              <h3 className="font-display font-bold text-lg text-brand-navy mb-2">Consulting Services</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">
                Manufacturing process optimization, quality system audits, lean practices, and operational efficiency advisory.
              </p>
            </div>
            <DirectoryButton tab="capabilities" item={5} className="text-xs font-semibold text-brand-blue hover:text-brand-deepBlue text-left flex items-center space-x-1 pt-3 border-t border-slate-100">
              <span>View Full Details</span>
            </DirectoryButton>
          </div>

        </div>

      </div>
    </section>
  );
}

export function QualitySection() {
  return (
    <section id="quality-brief" className="py-16 sm:py-22 bg-white border-b border-brand-border">
      <div className="site-container">

        <div className="max-w-3xl mb-10">
          <span className="section-kicker text-brand-deepBlue text-sm font-bold uppercase tracking-wider block mb-1">04 / QUALITY ASSURANCE</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy">
            Structured 4-Stage Quality Verification
          </h2>
          <p className="mt-2 text-brand-muted text-base">
            Every manufactured component is verified through four standardized quality inspection checkpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <div className="text-xs font-mono font-bold text-brand-blue mb-1">STAGE 01</div>
            <h3 className="font-display font-bold text-base text-brand-navy mb-2">Inward Material Checks</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Verification of raw material test certificates, visual condition, and dimensional conformity before cutting.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <div className="text-xs font-mono font-bold text-brand-blue mb-1">STAGE 02</div>
            <h3 className="font-display font-bold text-base text-brand-navy mb-2">In-Process Inspection</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              First-piece verification, shop-floor dimensional monitoring, and process stability tracking.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <div className="text-xs font-mono font-bold text-brand-blue mb-1">STAGE 03</div>
            <h3 className="font-display font-bold text-base text-brand-navy mb-2">Final Inspection</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              100% critical dimension checks, surface finish assessment, and non-destructive testing verification.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-brand-bgLight border border-brand-border">
            <div className="text-xs font-mono font-bold text-brand-blue mb-1">STAGE 04</div>
            <h3 className="font-display font-bold text-base text-brand-navy mb-2">Documentation &amp; Release</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Issuance of inspection reports, certificate of conformance, safe protective packaging, and dispatch release.
            </p>
          </div>

        </div>

        <div className="mt-6 text-right">
          <DirectoryButton tab="quality" className="text-sm font-semibold text-brand-blue hover:text-brand-deepBlue inline-flex items-center space-x-1">
            <span>Explore full quality procedures in detail</span>

          </DirectoryButton>
        </div>

      </div>
    </section>
  );
}

export function SectorsSection() {
  return (
    <section id="sectors-brief" className="py-16 sm:py-22 bg-brand-bgLight border-b border-brand-border">
      <div className="site-container">

        <div className="max-w-3xl mb-8">
          <span className="section-kicker text-brand-deepBlue text-sm font-bold uppercase tracking-wider block mb-1">05 / AEROSPACE SYSTEMS</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy">
            GHE &amp; GSE Equipments in Line with Industry 4.0
          </h2>
          <p className="mt-2 text-brand-muted text-base leading-relaxed">
            <strong>AAGNYA Q&amp;PRO LLP</strong> specializes in precision engineering, custom design, structural fabrication, and validation for aerospace and aviation Ground Handling Equipment (GHE) and Ground Support Equipment (GSE). Engineered for seamless integration into active aircraft final assembly lines, MRO hangars, and testing facilities, our systems incorporate ergonomic safety, load-bearing durability, and Industry 4.0 automation readiness. From initial 3D CAD modeling and structural load verification to shop-floor assembly and functional testing, we deliver dependable hardware tailored to critical defense and aviation programs.
          </p>
        </div>

        <div className="max-w-5xl">

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-brand-border shadow-card hover:border-brand-blue transition-all flex flex-col justify-between">
            <div>
              <div className="inline-flex flex-wrap items-center gap-y-1 space-x-2 px-3 py-1 rounded-full bg-sky-50 text-brand-blue text-xs font-mono font-semibold mb-3">
                <span>AEROSPACE &amp; AVIATION CORE</span>
                <span>&bull;</span>
                <span>EXECUTED GHE &amp; GSE SYSTEMS</span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-navy mb-2">
                Specialized Ground Handling, Jig Platforms &amp; Test Equipment
              </h3>

              <p className="text-slate-600 text-base leading-relaxed mb-5">
                Proven engineering execution across precision handling trolleys, assembly jig platforms, hydraulic/pneumatic test rigs, and access systems built for active aircraft assembly and maintenance lines.
              </p>

              <div className="bg-brand-bgLight p-5 rounded-xl border border-slate-200 text-sm space-y-3">
                <span className="font-semibold text-brand-blue block text-xs font-mono uppercase tracking-wider">
                  Key Executed Systems &amp; Equipment:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-slate-700">
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Trolley for installation / removal of engine of LCA Tejas</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Steering arm</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>FF loading / unloading trolley</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Fuel transfer pump</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Engine oil charging rig</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Foldable loom table for aircraft wiring</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Aircraft nose cone handling trolley</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Cabin pressurisation testing unit for LCA Tejas</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>LRU trolleys for aircraft components</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Adjustable platforms for aircraft assembly</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Trolley for aircraft structure storage</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Engine preservation trolley</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Rain water test rig for HTT-40 aircraft</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Cockpit access platform (VIP)</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>On-jig platform – front fuselage</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Tailboom integration system</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Working platform for helicopter coupling jig</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Working platform for main assembly jig</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span>Working platform for tailboom</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-brand-blue font-bold">&bull;</span>
                    <span className="font-semibold text-brand-navy">And many more custom GHE &amp; GSE systems...</span>
                  </div>
                </div>

                <p className="pt-3 border-t border-slate-200/80 text-xs text-slate-600 leading-relaxed">
                  <strong>Ongoing &amp; Expanded Portfolio:</strong> The equipment listed above represents a select highlight of our delivered hardware. Numerous additional custom GHE, GSE, automated jig platforms, and specialized aerospace assemblies have been successfully executed and are currently under active development.
                </p>
              </div>
            </div>

            <DirectoryButton tab="sectors" className="mt-6 text-sm font-semibold text-brand-blue hover:text-brand-deepBlue text-left flex items-center space-x-1 pt-3 border-t border-slate-100">
              <span>View In-Depth Scope in Side Menu</span>
            </DirectoryButton>
          </div>
        </div>

      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact-brief" className="py-16 sm:py-22 bg-white">
      <div className="site-container">

        <div className="bg-brand-bgLight rounded-3xl p-6 sm:p-10 border border-brand-border shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            <div className="lg:col-span-7 space-y-4">
              <span className="section-kicker text-brand-deepBlue text-sm font-bold uppercase tracking-wider block">06 / START A CONVERSATION</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy">
                Discuss Your Engineering or Quality Requirements
              </h2>
              <p className="text-brand-muted text-base leading-relaxed">
                Whether you require precision manufacturing supervision, quality inspection, or end-to-end support for GHE &amp; GSE hardware across aerospace and industrial programs, our engineering desk in Bengaluru is ready to assist.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4 text-sm text-slate-700">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-brand-blue flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <span>Email: <a href="mailto:sales@aagnya.co.in" className="text-brand-blue font-semibold hover:underline">sales@aagnya.co.in</a></span>
                </div>

                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-brand-blue flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span>Bengaluru, Karnataka, India</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <DirectoryButton tab="contact"
                className="w-full py-3.5 px-6 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-semibold text-sm transition-all shadow-subtle text-center"
              >
                Open Project Inquiry Form
              </DirectoryButton>
              <a
                href="mailto:sales@aagnya.co.in"
                className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-semibold text-sm transition-all text-center"
              >
                Send Email to sales@aagnya.co.in
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
