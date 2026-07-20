// ==========================================================
// GOOGLE REVIEWS — estrutura pronta para integração.
// Preencha GOOGLE_PLACES_API_KEY e GOOGLE_PLACE_ID no .env
// e as avaliações reais passarão a ser exibidas automaticamente.
// ==========================================================
export type GoogleReviewsData = {
  rating: number;
  totalReviews: number;
  reviews: { author: string; rating: number; text: string; time: string }[];
} | null;

export async function getGoogleReviews(): Promise<GoogleReviewsData> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null; // fallback: depoimentos internos

  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total,reviews&language=pt-BR&key=${key}`,
      { next: { revalidate: 86400 } }
    );
    const data = await res.json();
    if (!data.result) return null;
    return {
      rating: data.result.rating,
      totalReviews: data.result.user_ratings_total,
      reviews: (data.result.reviews || []).map((r: any) => ({
        author: r.author_name,
        rating: r.rating,
        text: r.text,
        time: r.relative_time_description,
      })),
    };
  } catch {
    return null;
  }
}
