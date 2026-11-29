export interface ServiceDetails {
  title: string;
  subtitle: string;
  description: string[];
  handles: string[];
  documents: string[];
  coverageNote: string;
  storyType?: string;
}

// Educational summaries. Coverage and any recovery depend on the actual policy
// and loss; these are not promises or accounts of particular client outcomes.
export const serviceDetails: Record<string, ServiceDetails> = {
  "storm-hurricane": {
    title: "Storm & Hurricane Damage Claims",
    subtitle: "Document the damage. Understand the next step in your insurance claim.",
    description: [
      "After a storm, property owners may be dealing with roof damage, water inside the building and temporary repairs at the same time. Claim Remedy Adjusters helps organize the damage documentation, review the policy and communicate with the insurer on your behalf.",
      "Our review starts with what happened, when the damage became visible, the repairs already made and the insurer’s response. We can help with a new claim or review an existing offer or denial. Inspection availability is confirmed when we speak with you.",
    ],
    handles: ["Wind-damaged roofs and exterior surfaces", "Rain intrusion and resulting interior damage", "Damaged fencing and other structures", "Personal property damaged in the event", "Disputed repair scope and estimates"],
    documents: ["Policy and declarations page", "Photos or video taken safely after the storm", "Temporary repair invoices and receipts", "Claim number, insurer letters and estimates"],
    coverageNote: "Wind, rain intrusion and rising floodwater can involve different coverage. Most homeowners policies do not cover flood damage; any separate flood policy needs its own review.",
    storyType: "Roof Claim",
  },
  "water-damage": {
    title: "Water Damage Insurance Claims",
    subtitle: "A clear record of the source, timeline and damage can help your claim move forward.",
    description: [
      "Water damage can affect finishes, cabinetry and parts of the building that are not immediately visible. We help document the reported loss and review the insurer’s estimate alongside the policy and available inspection records.",
      "Tell us when you first noticed the water, what was done to address it and whether a plumber or restoration company has inspected the property. You do not need to have every document ready to request a first conversation.",
    ],
    handles: ["Reported pipe leaks and plumbing failures", "Interior water damage to walls, floors and cabinets", "Rain intrusion associated with property damage", "Mitigation invoices and repair scope disputes", "Existing water-damage claim offers or denials"],
    documents: ["Policy, claim number and insurer correspondence", "Photos before and after cleanup", "Plumber findings or repair invoice, if available", "Drying records, estimates and receipts"],
    coverageNote: "The source and timing of the water matter. Plumbing leaks, repeated seepage and rising floodwater may be treated differently under your policy. A review does not establish coverage.",
  },
  "fire-smoke": {
    title: "Fire & Smoke Damage Claims",
    subtitle: "Organize the building, belongings and expense documentation after a fire.",
    description: [
      "A fire claim may involve more than the visibly burned area. Once the property is safe to access, a documented assessment can help identify the repair scope, smoke-related damage and affected belongings for the insurer’s review.",
      "Claim Remedy Adjusters works with you to organize the claim file and review estimates and communications. We explain what records are still needed and discuss disputed items with the insurance company.",
    ],
    handles: ["Fire-damaged building materials", "Reported smoke and soot damage", "Damaged personal property inventories", "Repair estimates and disputed scope", "Additional living expense documentation, if applicable"],
    documents: ["Policy and insurance company correspondence", "Fire incident report, if available", "Photos and a list of affected belongings", "Repair, cleaning and temporary accommodation receipts"],
    coverageNote: "Payment terms, depreciation, limits and additional living expense coverage depend on the policy. Do not enter a damaged property until the appropriate authorities say it is safe.",
  },
  "roof-claims": {
    title: "Roof Damage Insurance Claims",
    subtitle: "Understand what your roof estimate includes—and what needs a closer look.",
    description: [
      "A roof claim often turns on the reported cause of damage and the scope of repair. We review photos, inspection findings, estimates and the policy so the claim can be presented with a clear record of the loss.",
      "If the insurer has offered a repair payment or denied the claim, bring that response to your review. We can explain the disputed items, identify missing documentation and discuss available next steps. Specialist reports may be appropriate depending on the loss.",
    ],
    handles: ["Damaged or missing shingles and roof tiles", "Reported wind or impact damage", "Roof leaks and related interior damage", "Fascia, soffit and gutter damage", "Disagreements about repair scope or valuation"],
    documents: ["Policy and the insurer’s roof estimate or denial", "Photos taken safely from the ground or by an inspector", "Roof repair and maintenance records", "Inspection findings and temporary repair receipts"],
    coverageNote: "Damage, wear and maintenance issues are evaluated under the actual policy. Neither a roof inspection nor representation guarantees a replacement roof or payment.",
    storyType: "Roof Claim",
  },
  appraisal: {
    title: "Insurance Appraisal Services",
    subtitle: "Explore the next step when the amount of a loss is in dispute.",
    description: [
      "Some insurance policies include an appraisal process for disagreements about the amount of a loss. Before discussing that route, we review the policy wording, the estimates and the nature of the disagreement.",
      "Bring the insurer’s estimate and any contractor or independent estimate you have. We can discuss whether the issue is valuation, scope or a coverage question and explain our proposed role and fees before you decide how to proceed.",
    ],
    handles: ["Review of the policy’s appraisal wording", "Comparison of competing repair estimates", "Documentation of disputed valuation items", "Preparation of available loss records", "Discussion of the proposed appraisal scope"],
    documents: ["Complete policy, including endorsements", "Insurer and contractor estimates", "Payment and coverage letters", "Photos, reports and any appraisal correspondence"],
    coverageNote: "Appraisal is not available or appropriate for every dispute and does not automatically resolve coverage questions. Any appraisal engagement and fees are explained separately in writing.",
  },
  "mold-claims": {
    title: "Mold Damage Insurance Claims",
    subtitle: "Review the moisture history, remediation records and policy together.",
    description: [
      "A mold-related claim needs a clear account of the underlying moisture and the resulting property damage. We help organize available inspection records, photographs and remediation estimates for the insurance review.",
      "If an insurer has limited or denied payment, we examine that explanation against the policy and documented loss. Our role is claim representation; testing, remediation and health questions should be handled by the appropriate qualified professionals.",
    ],
    handles: ["Documentation of reported moisture and property damage", "Review of remediation estimates and invoices", "Existing claim offers or denial letters", "Coordination of available inspection documentation", "Policy limits and exclusions relevant to the reported loss"],
    documents: ["Policy and endorsements", "Leak, plumbing or restoration records", "Photos and any professional inspection or test report", "Insurer letters and remediation estimates"],
    coverageNote: "Mold coverage may be limited or excluded and can depend on the underlying cause. We cannot establish coverage from a photograph or guarantee reimbursement.",
  },
  "denied-claims": {
    title: "Denied & Underpaid Insurance Claims",
    subtitle: "Start with the insurer’s explanation and a careful review of the record.",
    description: [
      "An offer that appears too low or a denial can leave you unsure what to do next. Claim Remedy Adjusters reviews the insurer’s written explanation, the policy, estimates and available evidence with you.",
      "We help identify documentation gaps and discuss whether additional claim presentation or negotiation may be appropriate. We are public adjusters, not a law firm. Legal disputes or advice may require a licensed attorney.",
    ],
    handles: ["Written denial and coverage explanations", "Differences between repair estimates", "Missing documentation or disputed damage scope", "Existing claim communications and payment history", "Discussion of possible next steps"],
    documents: ["Complete policy and endorsements", "Denial letter or payment breakdown", "Photos, inspection reports and estimates", "Claim timeline and correspondence"],
    coverageNote: "A review does not guarantee that a claim can be reopened or a denial reversed. Policy terms, deadlines and the facts of the loss affect the available options.",
    storyType: "Denied Claim",
  },
  "commercial-property": {
    title: "Commercial Property Insurance Claims",
    subtitle: "Bring the building damage and business records into one organized claim file.",
    description: [
      "Commercial losses can involve building repairs, equipment, inventory and disruption to operations. We work with property owners to document the reported loss and review the insurer’s estimate against the available records and policy.",
      "The first conversation establishes who owns the damaged property, which policies may apply and what has already been submitted. Financial records and specialist assessments may be needed depending on the claim.",
    ],
    handles: ["Commercial building and tenant improvement damage", "Reported equipment and inventory losses", "Repair scope and valuation disagreements", "Business interruption documentation, when applicable", "Existing claim offers and communications"],
    documents: ["Commercial policy and relevant endorsements", "Ownership or lease information relevant to the loss", "Asset inventories, repair estimates and photographs", "Business records and expense receipts relevant to the claim"],
    coverageNote: "Business interruption and other commercial coverages have specific terms, limits and documentation requirements. We confirm the scope of our representation before you engage us.",
  },
};
