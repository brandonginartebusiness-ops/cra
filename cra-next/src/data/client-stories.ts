import { allReviews, type GoogleReview } from "@/data/reviews";

export interface ClientStory {
  slug: string;
  title: string;
  claimType: "roof" | "denied" | "communication";
  category: string;
  summary: string;
  review: GoogleReview;
  highlights: { title: string; text: string }[];
  sourceNote: string;
  serviceHref: string;
  serviceLabel: string;
}

function sourceReview(id: string): GoogleReview {
  const review = allReviews.find((item) => item.id === id);
  if (!review) throw new Error(`Missing client-story source review: ${id}`);
  return review;
}

// Based only on saved review wording. Add no settlement figures, property
// locations, or case-file details without supporting records.
export const clientStories: ClientStory[] = [
  {
    slug: "charlie-roof-claim-documentation",
    title: "Roof claim support, from photos to clear updates",
    claimType: "roof",
    category: "Roof claim",
    summary: "Charlie describes how Eddy explained the process, gathered photos and documentation, and kept him informed after rainstorms damaged his roof.",
    review: sourceReview("charlie-ramos"),
    highlights: [
      { title: "The situation Charlie described", text: "Charlie says the June 2024 rainstorms left his roof in rough shape and that he felt overwhelmed by the claim." },
      { title: "Documentation and adjuster meetings", text: "In his review, Charlie credits Eddy with gathering documentation and photos, explaining the process, and meeting with the insurance adjuster." },
      { title: "Knowing what came next", text: "Charlie says Eddy kept him updated throughout the process. His account emphasizes communication and thorough preparation." },
    ],
    sourceNote: "This story summarizes Charlie’s Google review excerpt. The excerpt does not state a settlement amount or identify the property’s location. It is a client account, not an independently audited claim file.",
    serviceHref: "/services/roof-claims",
    serviceLabel: "Roof damage claim help",
  },
  {
    slug: "esha-denied-roof-claim",
    title: "A client’s account of a denied roof claim",
    claimType: "denied",
    category: "Denied claim",
    summary: "Esha describes working with Eddy after an insurance denial and reports that her roof was eventually replaced following litigation.",
    review: sourceReview("esha-carter"),
    highlights: [
      { title: "An insurance denial", text: "Esha says her insurance company denied the claim and that Eddy helped her deal with the company." },
      { title: "Professional, informative support", text: "Her review describes Eddy as professional and informative, while acknowledging that the process took time." },
      { title: "The outcome Esha reported", text: "Esha reports that her roof was replaced after winning through litigation. Her review does not identify the legal representatives or give a settlement amount." },
    ],
    sourceNote: "This story summarizes Esha’s Google review. The litigation outcome is her account. Claim Remedy provides public adjusting services, not legal representation; this review does not establish that Eddy handled litigation. Individual outcomes depend on the policy and claim facts.",
    serviceHref: "/services/denied-claims",
    serviceLabel: "Denied claim review",
  },
  {
    slug: "tyshel-claim-communication",
    title: "Clear explanations throughout the claim process",
    claimType: "communication",
    category: "Client communication",
    summary: "Tyshel describes a team that answered questions, explained each step, and helped make an overwhelming insurance process easier to navigate.",
    review: sourceReview("tyshel-carr"),
    highlights: [
      { title: "Questions answered", text: "Tyshel says the team took time to explain every step and answer the questions she had about the process." },
      { title: "Updates along the way", text: "Her review describes knowing what to expect and feeling informed, without being rushed or left in the dark." },
      { title: "Support during a stressful process", text: "Tyshel credits the team’s patience, knowledge, and responsiveness with making the experience easier to navigate." },
    ],
    sourceNote: "This story summarizes Tyshel’s Google review. Her account does not specify the damage type, property location, claim dates, or a settlement amount. It describes her experience with the team.",
    serviceHref: "/contact",
    serviceLabel: "Talk about your claim",
  },
];

export function getClientStory(slug: string): ClientStory | undefined {
  return clientStories.find((story) => story.slug === slug);
}

export function getStoryForClaimType(type: string): ClientStory {
  const normalized = type.toLowerCase();
  return clientStories.find((story) => normalized.includes(story.claimType)) ?? clientStories[2];
}
