export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  timeAgo: string;
  relativeDate: string;
  claimType?: string;
  reviewUrl: string;
  sourceType?: "profile";
  isExcerpt?: boolean;
}

const placeId = "ChIJy6vXSOEIMK8RJvzhZzwTlxI";
export const googleReviewsUrl = `https://search.google.com/local/reviews?placeid=${placeId}`;
export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=Claim%20Remedy%20Adjusters&query_place_id=${placeId}`;

// Verified against the public Google listing. A dated snapshot, not an API feed.
// The aggregate is independent of the selected reviews displayed below.
export const googleRating = 5;
export const totalGoogleReviewCount = 63;
export const googleReviewsCheckedAt = "2026-09-14";
export const googleReviewsCheckedLabel = "September 14, 2026";
const profileUrl = (id: string) => `https://www.google.com/maps/contrib/${id}/reviews?hl=en`;

// Original wording. Relative ages are omitted so they do not become inaccurate.
export const latestReviews: GoogleReview[] = [
  { id: "rebeca-bustos-rivera", author: "Rebeca Bustos Rivera", rating: 5, text: "", timeAgo: "", relativeDate: "", reviewUrl: profileUrl("117442736972014735526"), sourceType: "profile" },
  { id: "joralix", author: "Joralix", rating: 5, text: "Excelente servicio, en tiempo récord, puntualidad, siempre dispuesto a responder cualquier duda, explicando cada parte del proceso, de verdad q muy conforme con todo, lo recomiendo 100%", timeAgo: "", relativeDate: "", reviewUrl: "https://maps.app.goo.gl/VHomue52FwJtA6s6A" },
  { id: "hebert-gil", author: "Hgcustom Hebert gil", rating: 5, text: "Buen trabajo conocedor de la materia y buena comunicación", timeAgo: "", relativeDate: "", reviewUrl: "https://maps.app.goo.gl/XJA73tE2qN2rEzuF6" },
  { id: "khiara-flaviani", author: "Khiara Flaviani", rating: 5, text: "Excelente servicio. Eddy y su equipo trabajan de manera muy profesional 100% recomendados!!", timeAgo: "", relativeDate: "", reviewUrl: "https://maps.app.goo.gl/8aMTtTz6vS3YGyfp6" },
  { id: "geovanny-pernia", author: "Geovanny Pernia", rating: 5, text: "Excelente desde el primer día muy atento los recomiendo gracias 💪", timeAgo: "", relativeDate: "", reviewUrl: "https://maps.app.goo.gl/cm3QUNxR9cD5HkV86" },
  { id: "esha-carter", author: "Esha Carter", rating: 5, text: "We had a great experience working with Eddy at Claim Remedy Adjusters. He was very professional and informative by helping us deal with our insurance company who denied our claim. It took some time but we finally got our roof replaced after winning through litigation. Thanks you so much!", timeAgo: "", relativeDate: "", claimType: "denied", reviewUrl: "https://maps.app.goo.gl/AN4VRrkV1nV3UHYX9" },
  { id: "ruth-garcia", author: "Ruth Garcia", rating: 5, text: "Most knowledgeable and supportive adjusters anyone can ask for. 10 out of 10, definitely recommend.", timeAgo: "", relativeDate: "", reviewUrl: "https://maps.app.goo.gl/Muq44K2PwZSu31QV9" },
  { id: "tyshel-carr", author: "Tyshel Carr", rating: 5, text: "We had a wonderful experience working with Eddy at Claim Remedy Adjusters. From the very beginning, the team was patient, knowledgeable, and incredibly supportive throughout the entire process. They took the time to explain every step, answered all of our questions, and made sure we understood what to expect along the way.\n\nNavigating an insurance claim can be overwhelming, but having a team that genuinely advocates for you and keeps you informed made all the difference. We always felt like they had our best interests in mind and never felt rushed or left in the dark.\n\nIf you're looking for a loss adjuster who is professional, responsive, and truly cares about their clients, I highly recommend Claim Remedy Adjusters. Thank you for making a stressful situation so much easier to navigate!", timeAgo: "", relativeDate: "", reviewUrl: "https://maps.app.goo.gl/8sbR5Jia8c3abCkx9" },
  { id: "luis", author: "Luis", rating: 5, text: "Very professional and the best service ever!", timeAgo: "", relativeDate: "", reviewUrl: "https://maps.app.goo.gl/EdAHhBbEmbD7MXtE7" },
  { id: "jorge-mike", author: "jorge mike", rating: 5, text: "En todo el proceso que tuve de la reclamación de mi techo fue muy claro y responsable con su trabajo y siempre estuvimos en contacto", timeAgo: "", relativeDate: "", claimType: "roof", reviewUrl: "https://maps.app.goo.gl/eNJd86ZrHNFiEHJ37" },
];

export const featuredReviews: GoogleReview[] = [
  { id: "judy-vasquez", author: "Judy Vasquez", rating: 5, text: "Our Home Insurance company really gave us hell on our claim from the Hurricane damage. They just don’t want to pay. Thank God Eddy was there who fought for us and did everything he can to get what we deserved in order to repair our home.", timeAgo: "September 4, 2025", relativeDate: "September 4, 2025", claimType: "hurricane", reviewUrl: profileUrl("114108016816115983361"), sourceType: "profile", isExcerpt: true },
  { id: "alexis-torres", author: "Alexis Torres", rating: 5, text: "I recently had the pleasure of working with Claim Remedy Adjuster after a water leak in my house. From the moment they arrived, their professionalism and expertise shone through.", timeAgo: "", relativeDate: "", claimType: "water", reviewUrl: profileUrl("109263068979952308476"), sourceType: "profile", isExcerpt: true },
  { id: "charlie-ramos", author: "Charlie Ramos", rating: 5, text: "When the June 2024 rainstorms left my roof in rough shape, I felt overwhelmed until Claim Remedy Adjusters stepped in. From day one, Eddy was there for me at every stage: explaining the process, gathering the right documentation and photos, meeting with the insurance adjuster, and keeping me updated so I never wondered what was next. He was proactive, thorough, and always on my side.", timeAgo: "September 8, 2025", relativeDate: "September 8, 2025", claimType: "roof", reviewUrl: profileUrl("100262398975650566596"), sourceType: "profile", isExcerpt: true },
  { id: "charles-jacque", author: "charles jacque", rating: 5, text: "From getting the plumber and the mold expert to assess the damage, Eddy was on it. He kept me informed of any delays and of course he pushed to get the maximum for my damages.", timeAgo: "December 4, 2024", relativeDate: "December 4, 2024", claimType: "mold", reviewUrl: profileUrl("103055771509149949367"), sourceType: "profile", isExcerpt: true },
  { id: "mayra-peralta", author: "Mayra Peralta", rating: 5, text: "Eddy and his team were great to work with. The team was very transparent from the beginning of the process till the end. The insurance company was very difficult but Eddy was key in staying on top of them to get us best resolution.", timeAgo: "September 10, 2025", relativeDate: "September 10, 2025", claimType: "denied", reviewUrl: profileUrl("117850622082523787367"), sourceType: "profile", isExcerpt: true },
  { id: "bettynas-creative", author: "Bettyna ́s Creative", rating: 5, text: "Con todo gusto puedo recomendar su gestión. Gracias al señor Eddy quien fue muy diligente. Son responsables amables y respetuosos. Prestan un servicio altamente calificado.", timeAgo: "", relativeDate: "", claimType: "commercial", reviewUrl: profileUrl("112044354717025445931"), sourceType: "profile", isExcerpt: true },
];

export const allReviews: GoogleReview[] = [
  ...latestReviews,
  ...featuredReviews,
  { id: "evolution-glass", author: "Evolution Glass and mirror", rating: 5, text: "The best service in Miami", timeAgo: "February 10, 2024", relativeDate: "February 10, 2024", reviewUrl: profileUrl("102679179182559600183"), sourceType: "profile" },
];
