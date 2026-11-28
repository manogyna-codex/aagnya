export function CapabilitiesDetails() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-sm font-mono text-brand-blue uppercase font-bold">Deep Dive Scope</span>
        <h3 className="font-display font-bold text-2xl text-brand-navy mt-0.5">
          Six Core Engineering Disciplines
        </h3>
        <p className="text-brand-muted text-sm mt-1">
          Detailed breakdown of our manufacturing management, sourcing coordination, and quality inspection workflows.
        </p>
      </div>

      <div className="space-y-4" id="capabilities-list">

        <div tabIndex={-1} className="capability-detail border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center justify-between mb-2">

            <span className="text-sm text-brand-muted">Manufacturing</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Engineering &amp; Manufacturing Support</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            We coordinate and supervise manufacturing execution across precision machining, sheet metal fabrication, and subassembly integration.
          </p>
          <div className="bg-brand-bgLight p-3.5 rounded-xl border border-slate-200 text-sm space-y-1.5">
            <span className="font-semibold text-slate-800 block">Key Scope &amp; Activities:</span>
            <ul className="text-slate-600 space-y-1 pl-4 list-disc">
              <li>Multi-axis CNC turning and milling supervision</li>
              <li>Precision sheet metal punching, bending, and laser cutting</li>
              <li>Jig and fixture concept reviews and assembly verification</li>
            </ul>
          </div>
        </div>

        <div tabIndex={-1} className="capability-detail border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center justify-between mb-2">

            <span className="text-sm text-brand-muted">Program Governance</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Project Management &amp; Execution Support</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Structured program tracking that ensures alignment between product specifications, vendor timelines, and on-time shipment milestones.
          </p>
          <div className="bg-brand-bgLight p-3.5 rounded-xl border border-slate-200 text-sm space-y-1.5">
            <span className="font-semibold text-slate-800 block">Key Scope &amp; Activities:</span>
            <ul className="text-slate-600 space-y-1 pl-4 list-disc">
              <li>Project scheduling, milestone tracking, and critical path governance</li>
              <li>Vendor coordination and cross-functional engineering communication</li>
              <li>Active risk identification and mitigation management</li>
              <li>Engineering change order (ECO) tracking and implementation</li>
            </ul>
          </div>
        </div>

        <div tabIndex={-1} className="capability-detail border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center justify-between mb-2">

            <span className="text-sm text-brand-muted">Design &amp; Engineering</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Product Development &amp; Design</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Translating functional concepts into production-ready physical components through rigorous DFM analysis and structured design engineering.
          </p>
          <div className="bg-brand-bgLight p-3.5 rounded-xl border border-slate-200 text-sm space-y-1.5">
            <span className="font-semibold text-slate-800 block">Key Scope &amp; Activities:</span>
            <ul className="text-slate-600 space-y-1 pl-4 list-disc">
              <li>Concept development and 2D/3D CAD drawing generation</li>
              <li>Design for Manufacturability (DFM) and assembly (DFA) reviews</li>
            </ul>
          </div>
        </div>

        <div tabIndex={-1} className="capability-detail border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center justify-between mb-2">

            <span className="text-sm text-brand-muted">Procurement &amp; Logistics</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Trading, Sourcing &amp; Supply</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Strategic procurement services connecting clients with reliable manufacturing facilities and certified raw material distributors.
          </p>
          <div className="bg-brand-bgLight p-3.5 rounded-xl border border-slate-200 text-sm space-y-1.5">
            <span className="font-semibold text-slate-800 block">Key Scope &amp; Activities:</span>
            <ul className="text-slate-600 space-y-1 pl-4 list-disc">
              <li>Supplier qualification and capability auditing</li>
              <li>Raw material mill test certificate verification</li>
              <li>Purchase order administration and expediting</li>
              <li>Export packaging and freight coordination</li>
            </ul>
          </div>
        </div>

        <div tabIndex={-1} className="capability-detail border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center justify-between mb-2">

            <span className="text-sm text-brand-muted">Verification &amp; Metrology</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Quality Assurance &amp; Metrology (QA/QC)</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Independent quality inspection to verify compliance with engineering drawings, geometric tolerances, and material specifications.
          </p>
          <div className="bg-brand-bgLight p-3.5 rounded-xl border border-slate-200 text-sm space-y-1.5">
            <span className="font-semibold text-slate-800 block">Key Scope &amp; Activities:</span>
            <ul className="text-slate-600 space-y-1 pl-4 list-disc">
              <li>Inward raw material chemical &amp; physical certificate verification</li>
              <li>Coordinate metrology, dimensional checks, and gauge calibration</li>
              <li>Surface finish, visual inspection, and non-destructive checks</li>
              <li>Final pre-shipment inspection (PSI) and Certificate of Conformance issuance</li>
            </ul>
          </div>
        </div>

        <div tabIndex={-1} className="capability-detail border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center justify-between mb-2">

            <span className="text-sm text-brand-muted">Operational Advisory</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Technical Advisory &amp; Consulting</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Consultative advisory services aimed at reducing manufacturing scrap, streamlining workflows, and implementing disciplined quality management.
          </p>
          <div className="bg-brand-bgLight p-3.5 rounded-xl border border-slate-200 text-sm space-y-1.5">
            <span className="font-semibold text-slate-800 block">Key Scope &amp; Activities:</span>
            <ul className="text-slate-600 space-y-1 pl-4 list-disc">
              <li>Quality management system advisory and internal audit readiness</li>
              <li>Root-cause problem solving and corrective action implementation</li>
              <li>Lean manufacturing and shop-floor waste reduction initiatives</li>
              <li>Process standardization and inspection procedure documentation</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

export function QualityDetails() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-sm font-mono text-brand-blue uppercase font-bold">Inspection Architecture</span>
        <h3 className="font-display font-bold text-2xl text-brand-navy mt-0.5">
          Four-Stage Quality Control Protocol
        </h3>
        <p className="text-brand-muted text-sm mt-1">
          Systematic quality gating that provides full traceability from raw material receipt through to final dispatch.
        </p>
      </div>

      <div className="space-y-4">

        <div className="border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center space-x-2 text-sm font-mono font-bold text-brand-blue mb-1">
            <span>CHECKPOINT 01</span>
            <span>&bull;</span>
            <span>INWARD RECEIPT</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Inward Material Verification</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Every incoming batch of raw material is audited prior to manufacturing to ensure compliance with material specifications.
          </p>
          <ul className="text-sm text-slate-600 space-y-1 pl-4 list-disc">
            <li>Mill Test Report (MTR) verification against purchase specifications</li>
            <li>Visual examination for surface defects, pitting, or transit oxidation</li>
            <li>Stock dimension verification (outer diameter, thickness, length)</li>
            <li>Batch identification tagging and material segregation</li>
          </ul>
        </div>

        <div className="border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center space-x-2 text-sm font-mono font-bold text-brand-blue mb-1">
            <span>CHECKPOINT 02</span>
            <span>&bull;</span>
            <span>PRODUCTION IN-LINE</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">In-Process Inspection &amp; First-Off Approval</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Continuous monitoring during setup and intermediate manufacturing phases to maintain dimensional repeatability.
          </p>
          <ul className="text-sm text-slate-600 space-y-1 pl-4 list-disc">
            <li>Formal First-Off part verification before full batch run authorization</li>
            <li>Periodic sampling of critical dimensions throughout the production cycle</li>
            <li>Tool wear checks and intermediate surface condition monitoring</li>
            <li>Non-conformance isolation to prevent defect propagation</li>
          </ul>
        </div>

        <div className="border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center space-x-2 text-sm font-mono font-bold text-brand-blue mb-1">
            <span>CHECKPOINT 03</span>
            <span>&bull;</span>
            <span>FINAL VALIDATION</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Final Pre-Dispatch Inspection (PSI)</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            A comprehensive final check of finished components against approved engineering drawings and purchase orders.
          </p>
          <ul className="text-sm text-slate-600 space-y-1 pl-4 list-disc">
            <li>100% check of customer-designated critical dimensions</li>
            <li>Geometric tolerances, perpendicularity, flatness, and thread inspection</li>
            <li>Surface finish, deburring, and coating/plating verification</li>
            <li>Sampling inspection per accepted international quality standards</li>
          </ul>
        </div>

        <div className="border border-brand-border rounded-2xl p-5 bg-white">
          <div className="flex items-center space-x-2 text-sm font-mono font-bold text-brand-blue mb-1">
            <span>CHECKPOINT 04</span>
            <span>&bull;</span>
            <span>RELEASE &amp; LOGISTICS</span>
          </div>
          <h4 className="font-display font-bold text-lg text-brand-navy mb-2">Documentation, Preservation &amp; Release</h4>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Final signoff guaranteeing that shipped components are accompanied by full inspection records and protected against transit degradation.
          </p>
          <ul className="text-sm text-slate-600 space-y-1 pl-4 list-disc">
            <li>Comprehensive Final Inspection Report (FIR) and dimensional sheets</li>
            <li>Certificate of Conformance (CoC) signed by qualified quality personnel</li>
            <li>Safe protective packaging and secure transit handling</li>
            <li>Labeling and dispatch traceability synchronization</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export function SectorsDetails() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-sm font-mono text-brand-blue uppercase font-bold">Industry Focus</span>
        <h3 className="font-display font-bold text-2xl text-brand-navy mt-0.5">
          Target Sector of Operation
        </h3>
        <p className="text-brand-muted text-sm mt-1">
          <strong>AAGNYA Q&amp;PRO LLP</strong> focuses our engineering capabilities, vendor network, and quality verification exclusively on:
        </p>
      </div>

      <div className="space-y-5">

        <div className="p-6 rounded-2xl border border-brand-border bg-white space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono font-bold text-brand-blue">CORE SECTOR</span>
            <span className="text-sm px-2.5 py-0.5 rounded-full bg-sky-50 text-brand-deepBlue font-medium">Exclusive Focus</span>
          </div>
          <h4 className="font-display font-bold text-xl text-brand-navy">GHE &amp; GSE Equipments in Line with Industry 4.0</h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            Specialized end-to-end engineering, precision fabrication, and validation for Ground Handling Equipment (GHE) and Ground Support Equipment (GSE) built for aerospace and aviation manufacturing, assembly, and maintenance operations.
          </p>
          <div className="bg-brand-bgLight p-4 rounded-xl border border-slate-200 text-sm space-y-2.5">
            <span className="font-semibold text-brand-blue block uppercase font-mono tracking-wider">Executed Products &amp; Systems Portfolio:</span>
            <ul className="text-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pl-4 list-disc">
              <li>Trolley for installation / removal of engine of LCA Tejas</li>
              <li>Steering arm</li>
              <li>FF loading / unloading trolley</li>
              <li>Fuel transfer pump</li>
              <li>Engine oil charging rig</li>
              <li>Foldable loom table for aircraft wiring</li>
              <li>Aircraft nose cone handling trolley</li>
              <li>Cabin pressurisation testing unit for LCA Tejas</li>
              <li>LRU trolleys for aircraft components</li>
              <li>Adjustable platforms for aircraft assembly</li>
              <li>Trolley for aircraft structure storage</li>
              <li>Engine preservation trolley</li>
              <li>Rain water test rig for HTT-40 aircraft</li>
              <li>Cockpit access platform (VIP)</li>
              <li>On-jig platform – front fuselage</li>
              <li>Tailboom integration system</li>
              <li>Working platform for helicopter coupling jig</li>
              <li>Working platform for main assembly jig</li>
              <li>Working platform for tailboom</li>
              <li className="font-semibold text-brand-navy">And many more custom GHE, GSE, and automated assembly systems...</li>
            </ul>
            <p className="pt-2.5 border-t border-slate-200/80 text-[11px] text-slate-600 leading-relaxed">
              The list above reflects a representative selection of our work—numerous additional custom ground support rigs, handling trolleys, and specialized aerospace fixtures have been completed and are currently in active production.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutDetails() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-sm font-mono text-brand-blue uppercase font-bold">Corporate Profile</span>
        <h3 className="font-display font-bold text-2xl text-brand-navy mt-0.5">
          About AAGNYA Q&amp;PRO LLP
        </h3>
        <p className="text-brand-muted text-sm mt-1">
          Established in Bengaluru, India to deliver uncompromising engineering execution and quality assurance.
        </p>
      </div>

      <div className="space-y-4 text-slate-700 text-sm leading-relaxed">

        <div className="bg-brand-bgLight p-5 rounded-2xl border border-brand-border space-y-3">
          <h4 className="font-display font-bold text-base text-brand-navy">Introduction</h4>
          <p>
            <strong>AAGNYA Q&amp;PRO LLP</strong> operates as an engineering liaison, manufacturing execution, and strategic sourcing partner. We support domestic and international clients by managing the operational complexities of precision manufacturing, vendor qualification, and quality verification.
          </p>
          <p>
            Rather than serving merely as a commercial intermediary, our organization emphasizes physical verification on the shop floor. We ensure drawings are strictly adhered to, fixtures are qualified, and quality records represent true dimensional conformance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-brand-border space-y-2.5">
            <span className="text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider block">Core Capabilities</span>
            <h4 className="font-display font-bold text-base text-brand-navy">Strengths</h4>
            <ul className="space-y-1.5 text-sm pl-4 list-disc text-slate-600">
              <li>Understanding of customer need and supply</li>
              <li>Strong engineering knowledge</li>
              <li>Strong process knowledge in food / process industry</li>
              <li>Vast mix of experience in multiple fields</li>
              <li>Good understanding of industrial needs and how to attend to it</li>
              <li>Ability to design complete engineered solutions and products</li>
            </ul>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-brand-border space-y-2.5">
            <span className="text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider block">Domain Focus</span>
            <h4 className="font-display font-bold text-base text-brand-navy">Expertise</h4>
            <ul className="space-y-1.5 text-sm pl-4 list-disc text-slate-600">
              <li>Product development</li>
              <li>Food Processing Plant equipment / machineries</li>
              <li>Project management</li>
              <li>Material Handling solutions for Storage, Aerospace industries – GHE/GSE, Trolleys, Jigs &amp; Fixtures</li>
              <li>ISO, ERP &amp; Standardization</li>
              <li>Value added for Process Engineering</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-brand-bgLight p-5 rounded-2xl border border-brand-border space-y-1.5">
            <span className="text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider block">01 &bull; Future Direction</span>
            <h4 className="font-display font-bold text-base text-brand-navy">Vision</h4>
            <p className="text-sm sm:text-sm text-slate-600">
              To make the best innovations for the future and make a mark on Indian and Global industrial sector, with technologically superior engineered products.
            </p>
          </div>

          <div className="bg-brand-bgLight p-5 rounded-2xl border border-brand-border space-y-1.5">
            <span className="text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider block">02 &bull; Engineering Purpose</span>
            <h4 className="font-display font-bold text-base text-brand-navy">Mission</h4>
            <p className="text-sm sm:text-sm text-slate-600">
              To have world class engineering and technology team to tackle the most difficult problems and emerge successful, repeatedly.
            </p>
          </div>

          <div className="bg-brand-bgLight p-5 rounded-2xl border border-brand-border space-y-1.5">
            <span className="text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider block">03 &bull; Client Commitment</span>
            <h4 className="font-display font-bold text-base text-brand-navy">Values</h4>
            <p className="text-sm sm:text-sm text-slate-600">
              To establish long term relationships with clients through responsive approach. To make Aagnya Q &amp; Pro a trusted brand globally with professional, technologically superior services.
            </p>
          </div>
        </div>

        <div className="bg-brand-bgLight p-5 rounded-2xl border border-brand-border space-y-3">
          <h4 className="font-display font-bold text-base text-brand-navy">Core Operating Principles</h4>
          <ul className="space-y-2 text-sm sm:text-sm pl-4 list-disc text-slate-600">
            <li><strong>Direct Technical Focus:</strong> Hands-on verification rather than paper-only management.</li>
            <li><strong>Reliable Manufacturing Network:</strong> Long-standing collaboration with vetted manufacturing facilities across India.</li>
            <li><strong>Intellectual Property Security:</strong> Strict confidentiality agreements and secure handling of proprietary client drawings.</li>
            <li><strong>Responsive Communication:</strong> Rapid technical feedback and transparent project milestone reporting.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
