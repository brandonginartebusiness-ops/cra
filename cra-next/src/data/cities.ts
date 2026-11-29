export type Region =
  | "South Florida — Miami-Dade"
  | "South Florida — Broward"
  | "South Florida — Palm Beach"
  | "Gulf Coast"
  | "Central Florida"
  | "North Florida"
  | "Florida Keys";

export interface DamageType {
  label: string;
  slug: string; // matches /services/[slug]
}

export interface CityData {
  city: string;
  slug: string;
  county: string;
  region: Region;
  description: string[];
  commonDamageTypes: DamageType[];
  nearbyAreas: { name: string; slug: string }[];
  featuredCaseType?: string; // matches caseResults[].type
}

export const cities: CityData[] = [
  {
    city: "Melbourne",
    slug: "melbourne",
    county: "Brevard County",
    region: "Central Florida",
    description: [
      "Claim Remedy Adjusters serves Melbourne property owners with property insurance claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and arrange inspection availability in Brevard County.",
      "For roof damage or rain inside your home, start by gathering photographs, temporary repair receipts, the policy and any letters from the insurer. The review looks at the reported source of the water and the scope of the damage, rather than assuming that every water loss has the same coverage.",
      "For a condominium or commercial property, bring the applicable unit, association or business policy and any relevant lease information. Responsibility for the building, interiors and contents needs to be established before the claim scope is presented.",
      "Whether you have a new claim, an offer you do not understand or a written denial, we can discuss the existing record and the next steps. The consultation does not guarantee coverage or a particular payment.",
    ],
    commonDamageTypes: [
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Storm & Wind", slug: "storm-hurricane" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
      { label: "Commercial Property", slug: "commercial-property" },
      { label: "Denied Claims", slug: "denied-claims" },
    ],
    nearbyAreas: [{ name: "Orlando", slug: "orlando" }, { name: "West Palm Beach", slug: "west-palm-beach" }],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "Pensacola",
    slug: "pensacola",
    county: "Escambia County",
    region: "North Florida",
    description: [
      "Claim Remedy Adjusters serves property owners in Pensacola and the surrounding Gulf Breeze, Pace and Milton areas. Our office is in Miami Lakes, and we confirm local inspection availability when discussing your claim. Assistance is available in English and Spanish.",
      "A storm loss can involve several parts of the property: the roof, interior finishes, fencing and belongings. Photos, inspection records and temporary repair receipts help establish which items were affected and what has already been done.",
      "If water entered the property, tell us whether it came through a damaged roof, a plumbing issue or rising water. Those sources can involve different policy terms, and a separate flood policy may need to be reviewed. An address or flood zone alone does not establish claim coverage.",
      "Bring your claim number and any estimate, payment letter or denial you have received. We review the documented loss with you and discuss a proposed scope of representation before you decide to hire us.",
    ],
    commonDamageTypes: [
      { label: "Storm & Wind", slug: "storm-hurricane" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
      { label: "Commercial Property", slug: "commercial-property" },
      { label: "Denied Claims", slug: "denied-claims" },
    ],
    nearbyAreas: [],
    featuredCaseType: "Roof Claim",
  },
  // ─── South Florida — Miami-Dade ──────────────────────────────────────────
  {
    city: "Miami Lakes",
    slug: "miami-lakes",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters is based at 7900 Oak Ln, Suite 400, in Miami Lakes. Property owners can call the office to discuss a new claim, an insurer’s offer, or a denial and arrange the next step. Reviews are available in English and Spanish.",
      "For a home or townhome with roof damage, collect photos of the affected roof and interior along with any inspection and repair records. If an association maintains the roof or exterior, bring its correspondence so responsibilities can be discussed before the claim is prepared.",
      "For a plumbing loss, a plumber’s findings, leak-detection records, and receipts for emergency work can help explain the reported source of damage. A wet ceiling, wall, or floor alone does not establish why the loss occurred or what the policy covers.",
      "Bring your policy, claim number if available, and any letters or estimates from the insurer. The initial review is free, and the team will explain the proposed scope and fee terms before you choose representation.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Mold Damage", slug: "mold-claims" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
    ],
    nearbyAreas: [
      { name: "Hialeah", slug: "hialeah" },
      { name: "Miami Gardens", slug: "miami-gardens" },
      { name: "Doral", slug: "doral" },
      { name: "Miami", slug: "miami" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Hialeah",
    slug: "hialeah",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy provides property claim reviews in English and Spanish for Hialeah owners. Our office is in Miami Lakes; contact us to discuss the property and inspection availability.",
      "If your property has older plumbing, keep the plumber’s diagnosis and any information about prior repairs. Document the areas damaged by water separately from the failed pipe or appliance so the review can consider the cause and extent of the loss.",
      "For a roof or exterior claim, gather the insurer’s estimate, photos, and repair proposals. If a letter mentions wear, maintenance, or an exclusion, bring that letter and the policy so the specific explanation can be reviewed.",
      "Bring your policy, claim number if available, and any letters or estimates from the insurer. The initial review is free, and the team will explain the proposed scope and fee terms before you choose representation.",
    ],
    commonDamageTypes: [
      { label: "Water Damage", slug: "water-damage" },
      { label: "Mold Damage", slug: "mold-claims" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
    ],
    nearbyAreas: [
      { name: "Miami Lakes", slug: "miami-lakes" },
      { name: "Miami Gardens", slug: "miami-gardens" },
      { name: "Doral", slug: "doral" },
      { name: "Miami", slug: "miami" },
    ],
    featuredCaseType: "Water Claim",
  },
  {
    city: "Miami",
    slug: "miami",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves Miami property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Miami condominium claim, start with the unit policy and the association’s contact information. Damage to a unit’s interior, common areas, and personal belongings may involve different responsibilities and records.",
      "For a single-family home, document the roof, walls, ceilings, and any other affected areas. For a commercial property, include the business policy, lease if relevant, and records of any interruption to operations.",
      "If an insurer’s estimate does not seem to address the damage you reported, keep a copy and note the specific items you want reviewed. Claim Remedy can discuss the documented differences without assuming that every repair is covered.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Miami Beach", slug: "miami-beach" },
      { name: "Coral Gables", slug: "coral-gables" },
      { name: "North Miami", slug: "north-miami" },
      { name: "Kendall", slug: "kendall" },
      { name: "Miami Lakes", slug: "miami-lakes" },
    ],
    featuredCaseType: "Denied Claim",
  },
  {
    city: "Doral",
    slug: "doral",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves Doral property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Doral home within an association, collect the owner’s policy, relevant association correspondence, and any documents identifying who maintains the affected roof or exterior.",
      "For a warehouse, office, or other commercial property, bring the business policy and lease information. Building damage, tenant improvements, inventory, and equipment need to be identified separately when documenting a loss.",
      "Photos taken before emergency repairs, contractor estimates, and receipts can help establish the property’s condition and the work already completed. Keep dates and descriptions with each document where available.",
    ],
    commonDamageTypes: [
      { label: "Commercial Property", slug: "commercial-property" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
    ],
    nearbyAreas: [
      { name: "Miami Lakes", slug: "miami-lakes" },
      { name: "Hialeah", slug: "hialeah" },
      { name: "Miami", slug: "miami" },
      { name: "Kendall", slug: "kendall" },
    ],
    featuredCaseType: "Commercial Loss",
  },
  {
    city: "Miami Gardens",
    slug: "miami-gardens",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves Miami Gardens property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Miami Gardens roof claim, document both the exterior damage and any related ceiling or wall damage. Existing roof inspection records and prior repair invoices can provide useful context.",
      "If a plumbing incident affected several rooms, keep a room-by-room photo record and the plumber’s findings. List damaged flooring, cabinetry, and personal belongings separately.",
      "Bring any offer or denial from the insurer to the review. The team can compare the explanation with the policy, the available inspection findings, and the damage you reported.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Miami Lakes", slug: "miami-lakes" },
      { name: "Hialeah", slug: "hialeah" },
      { name: "North Miami", slug: "north-miami" },
      { name: "Miami", slug: "miami" },
    ],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "Homestead",
    slug: "homestead",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves Homestead property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Homestead property with a detached garage, shed, or other outbuilding, identify each affected structure and gather the applicable policy documents. Do not assume every structure has the same coverage.",
      "If the loss involves a home and agricultural or business use on the same property, explain those uses during the initial review. Photos, equipment records, and any separate policies help clarify the scope of the loss.",
      "For roof and rain damage, preserve inspection findings and temporary repair receipts. Explain when you first noticed the damage and what steps have already been taken.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Kendall", slug: "kendall" },
      { name: "Miami", slug: "miami" },
      { name: "Key West", slug: "key-west" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Kendall",
    slug: "kendall",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves Kendall property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Kendall home or townhome, start with photos of the affected rooms and exterior. If an association is involved, keep its notices and ask which building elements it maintains.",
      "A water claim review benefits from the reported source of the leak, a plumber’s findings if available, and a record of the damage to floors, walls, and cabinets. Include receipts for emergency work.",
      "When reviewing an insurer’s payment, separate the estimate, deductible, and any explanation of depreciation. Questions about a payment are easier to discuss with the complete letter and estimate in hand.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Miami", slug: "miami" },
      { name: "Homestead", slug: "homestead" },
      { name: "Coral Gables", slug: "coral-gables" },
      { name: "Doral", slug: "doral" },
    ],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "Coral Gables",
    slug: "coral-gables",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves Coral Gables property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "If a Coral Gables property has historic features or custom finishes, document those details before repairs. Existing photos, material descriptions, and contractor proposals help explain the work being considered.",
      "For a tile roof, photograph the reported damage and retain inspection findings and information about earlier repairs. A review considers the actual damage and policy terms rather than making assumptions from roof age alone.",
      "If approvals or specialized restoration are part of a repair proposal, include those documents in the claim record. The presence of a permit or restoration requirement does not by itself establish insurance coverage.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
    ],
    nearbyAreas: [
      { name: "Miami", slug: "miami" },
      { name: "Kendall", slug: "kendall" },
      { name: "Miami Beach", slug: "miami-beach" },
    ],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "North Miami",
    slug: "north-miami",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves North Miami property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a North Miami plumbing claim, keep the plumber’s report, leak-detection findings, and photos of the areas affected. Those records can help distinguish the reported cause from the resulting property damage.",
      "For a condominium unit, identify whether the water came from within the unit, another unit, or a common building area. Association correspondence and the unit policy are useful starting points.",
      "If a claim is denied, bring the complete denial letter rather than only the payment summary. The review needs the insurer’s stated reason and the relevant policy language.",
    ],
    commonDamageTypes: [
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Miami", slug: "miami" },
      { name: "Miami Beach", slug: "miami-beach" },
      { name: "Miami Gardens", slug: "miami-gardens" },
    ],
    featuredCaseType: "Water Claim",
  },
  {
    city: "Miami Beach",
    slug: "miami-beach",
    county: "Miami-Dade County",
    region: "South Florida — Miami-Dade",
    description: [
      "Claim Remedy Adjusters serves Miami Beach property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Miami Beach condominium, gather the unit policy, association contact details, and correspondence about the affected building areas. Unit interiors and common elements may require separate documentation.",
      "If a beachfront or other property experienced water damage, record where the water entered and provide any inspection findings. Wind-driven rain, plumbing water, and rising floodwater can raise different coverage questions.",
      "For a hotel, rental, or commercial property, keep repair records and business records separately. An interruption to use or income needs to be considered under the applicable policy terms.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Miami", slug: "miami" },
      { name: "North Miami", slug: "north-miami" },
      { name: "Coral Gables", slug: "coral-gables" },
    ],
    featuredCaseType: "Denied Claim",
  },

  // ─── South Florida — Broward ─────────────────────────────────────────────
  {
    city: "Fort Lauderdale",
    slug: "fort-lauderdale",
    county: "Broward County",
    region: "South Florida — Broward",
    description: [
      "Claim Remedy Adjusters serves Fort Lauderdale property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Fort Lauderdale property near a canal or other waterway, document the observed water entry and any professional findings. A waterfront address does not identify the source of a particular loss or establish coverage.",
      "For roof damage followed by interior water intrusion, retain photos from both areas and any temporary repair invoices. Include the timeline you observed, without guessing at the cause.",
      "For a condominium or commercial claim, bring the relevant policies, association notices, or lease provisions. The review begins by identifying the property interests and damage involved.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Hollywood", slug: "hollywood" },
      { name: "Pompano Beach", slug: "pompano-beach" },
      { name: "Coral Springs", slug: "coral-springs" },
      { name: "Miramar", slug: "miramar" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Hollywood",
    slug: "hollywood",
    county: "Broward County",
    region: "South Florida — Broward",
    description: [
      "Claim Remedy Adjusters serves Hollywood property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Hollywood house or condominium, identify the roof, interior, and belongings affected by the loss. Keep association records if shared building elements are involved.",
      "If a property is used as a rental or hospitality business, explain that use during the review and bring the applicable policy. Building repairs and any loss of rental or business income require their own records.",
      "If repair work has already started, preserve before-and-after photos, inspection findings, and invoices. These records help explain what was damaged and what has since changed.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Fort Lauderdale", slug: "fort-lauderdale" },
      { name: "Pembroke Pines", slug: "pembroke-pines" },
      { name: "Miramar", slug: "miramar" },
    ],
    featuredCaseType: "Water Claim",
  },
  {
    city: "Pembroke Pines",
    slug: "pembroke-pines",
    county: "Broward County",
    region: "South Florida — Broward",
    description: [
      "Claim Remedy Adjusters serves Pembroke Pines property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Pembroke Pines property in a community association, collect the owner’s policy and any relevant association notices. Clarify who is responsible for the roof, exterior, and interior repairs.",
      "If a leak affected flooring across several rooms, prepare photos and a room-by-room list of the reported damage. Include the leak source and any professional inspection or repair findings.",
      "Bring the insurer’s complete estimate and any contractor proposal you want reviewed. Differences in scope, materials, or quantities are more useful to discuss than comparing only the final totals.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Miramar", slug: "miramar" },
      { name: "Hollywood", slug: "hollywood" },
      { name: "Coral Springs", slug: "coral-springs" },
    ],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "Miramar",
    slug: "miramar",
    county: "Broward County",
    region: "South Florida — Broward",
    description: [
      "Claim Remedy Adjusters serves Miramar property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Miramar home or townhome, keep photographs, roof or plumbing inspection findings, and receipts for emergency work. If the association controls a damaged exterior element, include its correspondence.",
      "For an office, warehouse, or other business property, identify building damage separately from inventory, equipment, and tenant improvements. Bring the policy and relevant lease information.",
      "If operations were interrupted, preserve records of the interruption and the expenses you incurred. The review considers the specific business policy rather than assuming every expense is recoverable.",
    ],
    commonDamageTypes: [
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Commercial Property", slug: "commercial-property" },
    ],
    nearbyAreas: [
      { name: "Pembroke Pines", slug: "pembroke-pines" },
      { name: "Hollywood", slug: "hollywood" },
      { name: "Miami Gardens", slug: "miami-gardens" },
    ],
    featuredCaseType: "Water Claim",
  },
  {
    city: "Coral Springs",
    slug: "coral-springs",
    county: "Broward County",
    region: "South Florida — Broward",
    description: [
      "Claim Remedy Adjusters serves Coral Springs property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Coral Springs property affected by a fallen tree or branch, photograph the affected structures and keep removal and emergency repair invoices. Document what you observed without attempting unsafe roof access.",
      "For roof or window damage, include inspection records and photos of any related interior damage. Existing maintenance and repair records can help explain the property’s condition before the loss.",
      "If the insurer’s estimate or decision raises questions, bring the full document and list the specific damaged items you want reviewed.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Pompano Beach", slug: "pompano-beach" },
      { name: "Boca Raton", slug: "boca-raton" },
      { name: "Pembroke Pines", slug: "pembroke-pines" },
    ],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "Pompano Beach",
    slug: "pompano-beach",
    county: "Broward County",
    region: "South Florida — Broward",
    description: [
      "Claim Remedy Adjusters serves Pompano Beach property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Pompano Beach condominium claim, gather the unit policy and any association correspondence. Explain whether the damage involves a private unit, a shared building area, or both.",
      "If a coastal property experienced water intrusion, document where the water was observed and retain any reports about its source. Flood and property policies may need separate review.",
      "For a commercial property, include photographs of damaged building elements, equipment, and contents. Label the items and keep repair proposals or purchase records where available.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Commercial Property", slug: "commercial-property" },
    ],
    nearbyAreas: [
      { name: "Fort Lauderdale", slug: "fort-lauderdale" },
      { name: "Coral Springs", slug: "coral-springs" },
      { name: "Boca Raton", slug: "boca-raton" },
    ],
    featuredCaseType: "Hurricane Claim",
  },

  // ─── South Florida — Palm Beach ──────────────────────────────────────────
  {
    city: "Boca Raton",
    slug: "boca-raton",
    county: "Palm Beach County",
    region: "South Florida — Palm Beach",
    description: [
      "Claim Remedy Adjusters serves Boca Raton property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "If a Boca Raton property contains custom cabinetry, flooring, or other finishes, keep material descriptions, prior photos, and repair proposals. Detailed records help explain the claimed repair scope.",
      "For a condominium or association-managed property, bring the relevant policies and correspondence so the responsibility for each affected area can be discussed.",
      "An insurer’s estimate can be reviewed against the documented damage and contractor proposals. The value or appearance of a property alone does not determine what its policy covers.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Delray Beach", slug: "delray-beach" },
      { name: "Pompano Beach", slug: "pompano-beach" },
      { name: "Boynton Beach", slug: "boynton-beach" },
    ],
    featuredCaseType: "Commercial Loss",
  },
  {
    city: "West Palm Beach",
    slug: "west-palm-beach",
    county: "Palm Beach County",
    region: "South Florida — Palm Beach",
    description: [
      "Claim Remedy Adjusters serves West Palm Beach property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a West Palm Beach home with historic details or custom materials, document those features and keep proposals that explain the proposed repairs. Avoid relying on a single overall repair total.",
      "For a condominium, office, or other commercial property, bring the applicable policies, association records, or lease information. Identify which interests and building areas were affected.",
      "If water entered the property, retain the timeline and any findings about the source. The review considers that evidence and the policy terms before discussing the next step.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Commercial Property", slug: "commercial-property" },
    ],
    nearbyAreas: [
      { name: "Boca Raton", slug: "boca-raton" },
      { name: "Boynton Beach", slug: "boynton-beach" },
      { name: "Jupiter", slug: "jupiter" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Boynton Beach",
    slug: "boynton-beach",
    county: "Palm Beach County",
    region: "South Florida — Palm Beach",
    description: [
      "Claim Remedy Adjusters serves Boynton Beach property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Boynton Beach house or condominium, photograph the damaged areas and list any personal property affected. If shared building components are involved, include association correspondence.",
      "For roof and rain intrusion questions, keep roof inspection findings alongside photos of interior damage. This helps show both the reported entry point and the resulting damage.",
      "If you have already received a payment, bring the accompanying estimate and explanation. A claim review can address specific questions about what was included, excluded, or deducted.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Delray Beach", slug: "delray-beach" },
      { name: "West Palm Beach", slug: "west-palm-beach" },
      { name: "Boca Raton", slug: "boca-raton" },
    ],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "Delray Beach",
    slug: "delray-beach",
    county: "Palm Beach County",
    region: "South Florida — Palm Beach",
    description: [
      "Claim Remedy Adjusters serves Delray Beach property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Delray Beach property with original finishes or renovation work, retain photos and records that show the condition before the loss. Include detailed proposals for the repairs now needed.",
      "If damage affects a rental or storefront, explain the property’s use and bring the applicable policy and lease. Building damage and interruption-related costs need separate documentation.",
      "If the insurer has requested more information, bring the request and the records you have already submitted. The team can help identify the questions still needing a response.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
    ],
    nearbyAreas: [
      { name: "Boca Raton", slug: "boca-raton" },
      { name: "Boynton Beach", slug: "boynton-beach" },
      { name: "West Palm Beach", slug: "west-palm-beach" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Jupiter",
    slug: "jupiter",
    county: "Palm Beach County",
    region: "South Florida — Palm Beach",
    description: [
      "Claim Remedy Adjusters serves Jupiter property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Jupiter waterfront property, record what you observed about the source and entry point of water. Include inspection findings and any separate flood policy for review where relevant.",
      "For a house or association-managed property, identify affected roofs, exterior finishes, interiors, and contents separately. Keep documents identifying responsibility for shared elements.",
      "If the loss involves custom materials or equipment, provide photos, descriptions, and available purchase or repair records. These details can support a clearer discussion of the damage.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
    ],
    nearbyAreas: [
      { name: "West Palm Beach", slug: "west-palm-beach" },
      { name: "Boynton Beach", slug: "boynton-beach" },
      { name: "Delray Beach", slug: "delray-beach" },
    ],
    featuredCaseType: "Hurricane Claim",
  },

  // ─── Gulf Coast ──────────────────────────────────────────────────────────
  {
    city: "Tampa",
    slug: "tampa",
    county: "Hillsborough County",
    region: "Gulf Coast",
    description: [
      "Claim Remedy Adjusters serves Tampa property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Tampa home, condominium, or commercial property, begin with the applicable policy and a description of the damage. Association or lease records can help identify who is responsible for each affected area.",
      "If a property near the bay or another waterway experienced water damage, describe what you actually observed. Rain intrusion, plumbing leaks, and rising water are different causes that need evidence and policy review.",
      "Keep emergency repair invoices, inspection findings, and the insurer’s estimate together. If you disagree with a scope of repair, identify the items or measurements in question.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Commercial Property", slug: "commercial-property" },
    ],
    nearbyAreas: [
      { name: "St. Petersburg", slug: "st-petersburg" },
      { name: "Clearwater", slug: "clearwater" },
      { name: "Sarasota", slug: "sarasota" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "St. Petersburg",
    slug: "st-petersburg",
    county: "Pinellas County",
    region: "Gulf Coast",
    description: [
      "Claim Remedy Adjusters serves St. Petersburg property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a St. Petersburg home with original materials or prior renovations, include photos and records showing the property before the damage. Contractor proposals should describe the affected components.",
      "For a condominium claim, gather the unit policy and relevant association correspondence. Shared exterior damage and private interior damage may require different records.",
      "If the property experienced both wind and water damage, document each observation and provide the policies that may apply. The review does not assume one cause explains every damaged item.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Tampa", slug: "tampa" },
      { name: "Clearwater", slug: "clearwater" },
      { name: "Sarasota", slug: "sarasota" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Clearwater",
    slug: "clearwater",
    county: "Pinellas County",
    region: "Gulf Coast",
    description: [
      "Claim Remedy Adjusters serves Clearwater property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Clearwater condominium or resort property, identify the unit, shared building elements, and contents affected. Bring relevant association notices, policies, and repair records.",
      "For a house or business with water intrusion, preserve photos of the entry points and the damaged areas. Include any findings that explain whether the water came from plumbing, rainfall, or rising water.",
      "If property use or business operations were interrupted, keep records of dates and expenses. Those records need to be considered under the applicable policy before discussing a potential claim.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Commercial Property", slug: "commercial-property" },
    ],
    nearbyAreas: [
      { name: "Tampa", slug: "tampa" },
      { name: "St. Petersburg", slug: "st-petersburg" },
      { name: "Sarasota", slug: "sarasota" },
    ],
    featuredCaseType: "Commercial Loss",
  },
  {
    city: "Sarasota",
    slug: "sarasota",
    county: "Sarasota County",
    region: "Gulf Coast",
    description: [
      "Claim Remedy Adjusters serves Sarasota property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Sarasota home or condominium, gather photos of the damaged building elements and belongings. If the property has custom finishes, include material descriptions and detailed repair proposals.",
      "For an association-managed property, include relevant correspondence and the applicable policies. The review needs to identify which party is responsible for the affected areas.",
      "If emergency repairs were necessary, keep before-and-after photos and receipts. Tell the team what has already changed so the claim record can accurately describe the loss.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Tampa", slug: "tampa" },
      { name: "Fort Myers", slug: "fort-myers" },
      { name: "Clearwater", slug: "clearwater" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Fort Myers",
    slug: "fort-myers",
    county: "Lee County",
    region: "Gulf Coast",
    description: [
      "Claim Remedy Adjusters serves Fort Myers property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Fort Myers property with roof and interior damage, document each affected area and retain inspection reports. Keep temporary repair receipts and the dates you first observed the damage.",
      "If wind and rising water both affected the property, provide the available evidence and any separate flood policy. Each reported cause needs to be considered rather than treating all water damage alike.",
      "For an existing claim, gather the insurer’s letters, estimates, payments, and repair proposals. A review focuses on the current claim record and any specific questions about the documented damage.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Denied Claim", slug: "denied-claims" },
    ],
    nearbyAreas: [
      { name: "Naples", slug: "naples" },
      { name: "Sarasota", slug: "sarasota" },
    ],
    featuredCaseType: "Denied Claim",
  },
  {
    city: "Naples",
    slug: "naples",
    county: "Collier County",
    region: "Gulf Coast",
    description: [
      "Claim Remedy Adjusters serves Naples property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "If a Naples property has custom finishes, specialized equipment, or other distinctive features, document their condition and retain detailed repair proposals. The claim review depends on the actual policy and damage.",
      "For a condominium or association-managed property, bring the relevant policies and association communications. Separate common building elements from unit interiors and personal belongings.",
      "If more than one source of damage is involved, keep inspection findings and photographs organized by area. That record helps explain which questions need to be addressed with the insurer.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Fort Myers", slug: "fort-myers" },
      { name: "Sarasota", slug: "sarasota" },
    ],
    featuredCaseType: "Commercial Loss",
  },

  // ─── Central Florida ─────────────────────────────────────────────────────
  {
    city: "Orlando",
    slug: "orlando",
    county: "Orange County",
    region: "Central Florida",
    description: [
      "Claim Remedy Adjusters serves Orlando property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For an Orlando rental or hospitality property, explain how the building is used and bring the applicable policy. A residential, landlord, or commercial policy can involve different terms.",
      "For roof or plumbing damage, keep photos of the affected areas, professional findings, and temporary repair records. Identify damaged belongings separately from building repairs.",
      "For a business interruption question, retain the policy and records of operations, expenses, and the interruption. A review of the specific coverage is needed before estimating a potential recovery.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Commercial Property", slug: "commercial-property" },
    ],
    nearbyAreas: [
      { name: "Tampa", slug: "tampa" },
      { name: "Daytona Beach", slug: "daytona-beach" },
      { name: "Gainesville", slug: "gainesville" },
    ],
    featuredCaseType: "Commercial Loss",
  },

  // ─── North Florida ────────────────────────────────────────────────────────
  {
    city: "Jacksonville",
    slug: "jacksonville",
    county: "Duval County",
    region: "North Florida",
    description: [
      "Claim Remedy Adjusters serves Jacksonville property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Jacksonville property near a river or the coast, document the observed source of any water intrusion and provide available inspection findings. A flood-zone designation alone does not determine coverage for a loss.",
      "For an older home or renovated property, keep previous inspection and repair records along with current damage photos. Those records help explain the property’s condition and the work being proposed.",
      "If the property is rented or used commercially, include the applicable policy and lease. Identify building damage, contents, and any interruption-related questions separately.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Mold Damage", slug: "mold-claims" },
    ],
    nearbyAreas: [
      { name: "Gainesville", slug: "gainesville" },
      { name: "Daytona Beach", slug: "daytona-beach" },
      { name: "Tallahassee", slug: "tallahassee" },
    ],
    featuredCaseType: "Water Claim",
  },
  {
    city: "Tallahassee",
    slug: "tallahassee",
    county: "Leon County",
    region: "North Florida",
    description: [
      "Claim Remedy Adjusters serves Tallahassee property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Tallahassee property affected by a fallen tree or branch, collect photos of the damage and invoices for emergency work. Only document areas that are safe to access.",
      "For a rental property, bring the landlord policy and any relevant lease information. Damage to the building, a tenant’s belongings, and lost rental income involve different interests and records.",
      "If the insurer has issued a decision, provide the complete letter and estimate. The review addresses the reported damage and stated policy reasons rather than assuming a storm automatically establishes coverage.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
    ],
    nearbyAreas: [
      { name: "Gainesville", slug: "gainesville" },
      { name: "Jacksonville", slug: "jacksonville" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Gainesville",
    slug: "gainesville",
    county: "Alachua County",
    region: "North Florida",
    description: [
      "Claim Remedy Adjusters serves Gainesville property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Gainesville rental property, identify the owner’s and tenant’s interests and provide the applicable policy and lease. Building damage and a tenant’s contents should be documented separately.",
      "For roof, plumbing, or other property damage, keep a timeline of what was observed and any professional findings. Include receipts for emergency repairs and photos taken before changes were made.",
      "If you received an estimate, payment, or denial, bring the full documents to the review. Specific questions about the repair scope and policy terms help guide the next step.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
    ],
    nearbyAreas: [
      { name: "Ocala", slug: "ocala" },
      { name: "Jacksonville", slug: "jacksonville" },
      { name: "Tallahassee", slug: "tallahassee" },
    ],
    featuredCaseType: "Roof Claim",
  },
  {
    city: "Daytona Beach",
    slug: "daytona-beach",
    county: "Volusia County",
    region: "North Florida",
    description: [
      "Claim Remedy Adjusters serves Daytona Beach property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For a Daytona Beach condominium or hospitality property, gather the applicable policies and association or lease records. Identify shared building areas, unit interiors, equipment, and contents separately.",
      "If water entered a beachside or inland property, keep evidence about where it came from and the areas affected. Location alone does not show whether a particular loss is covered.",
      "If damage disrupted property use or business operations, retain the relevant dates, expenses, and business records. These questions need to be reviewed under the specific policy.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Commercial Property", slug: "commercial-property" },
    ],
    nearbyAreas: [
      { name: "Jacksonville", slug: "jacksonville" },
      { name: "Orlando", slug: "orlando" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
  {
    city: "Ocala",
    slug: "ocala",
    county: "Marion County",
    region: "North Florida",
    description: [
      "Claim Remedy Adjusters serves Ocala property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "For an Ocala property with a barn, detached structure, or business use, identify each building and activity during the initial review. Bring the applicable policies rather than assuming all structures share the same coverage.",
      "If the loss involves a manufactured home or specialized equipment, include identifying information, photos, and available repair or purchase records. Detailed records help explain the property involved.",
      "For roof, fire, or water damage, retain professional findings, emergency repair invoices, and the insurer’s correspondence. If the reported damage requires a specialist, discuss that need during the review.",
    ],
    commonDamageTypes: [
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Fire & Smoke", slug: "fire-smoke" },
    ],
    nearbyAreas: [
      { name: "Gainesville", slug: "gainesville" },
      { name: "Orlando", slug: "orlando" },
      { name: "Tampa", slug: "tampa" },
    ],
    featuredCaseType: "Roof Claim",
  },

  // ─── Florida Keys ────────────────────────────────────────────────────────
  {
    city: "Key West",
    slug: "key-west",
    county: "Monroe County",
    region: "Florida Keys",
    description: [
      "Claim Remedy Adjusters serves Key West property owners with claim reviews in English and Spanish. Our office is in Miami Lakes; contact us to discuss your loss and confirm inspection availability.",
      "If a Key West property has historic features or original materials, retain photos, material descriptions, and repair proposals that explain the work needed. Any restoration requirements should be documented separately.",
      "For a property affected by wind and water, provide available inspection findings and all potentially relevant policies. An island address does not establish the cause of damage, coverage, or a flood-insurance requirement.",
      "For a rental, hotel, restaurant, or other commercial property, organize building repairs and business records separately. Loss of use or business income questions depend on the policy and the facts of the interruption.",
    ],
    commonDamageTypes: [
      { label: "Hurricane & Wind", slug: "storm-hurricane" },
      { label: "Water Damage", slug: "water-damage" },
      { label: "Roof Claims", slug: "roof-claims" },
      { label: "Appraisal", slug: "appraisal" },
    ],
    nearbyAreas: [
      { name: "Homestead", slug: "homestead" },
      { name: "Miami", slug: "miami" },
    ],
    featuredCaseType: "Hurricane Claim",
  },
];

// ── Lookup helpers ────────────────────────────────────────────────────────────
export function getCityBySlug(slug: string): CityData | undefined {
  return cities.find((c) => c.slug === slug);
}

export const allSlugs = cities.map((c) => c.slug);

export const regionOrder: Region[] = [
  "South Florida — Miami-Dade",
  "South Florida — Broward",
  "South Florida — Palm Beach",
  "Gulf Coast",
  "Central Florida",
  "North Florida",
  "Florida Keys",
];

export function citiesByRegion(): Map<Region, CityData[]> {
  const map = new Map<Region, CityData[]>();
  for (const region of regionOrder) {
    map.set(region, cities.filter((c) => c.region === region));
  }
  return map;
}

// Slug-to-city name map used by ServiceAreaMap and other components
export const citySlugMap: Record<string, string> = Object.fromEntries(
  cities.map((c) => [c.city, c.slug])
);
