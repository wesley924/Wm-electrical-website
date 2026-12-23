// Live Google reviews for the homepage (Places API New).
// Needs one environment variable in Vercel: GOOGLE_PLACES_API_KEY
// The key stays on the server and is never sent to the browser.

// WM Electrical Group's Google Place ID (public, safe to keep in code)
const PLACE_ID = process.env.GOOGLE_PLACE_ID || "ChIJ3Sh0hfbMESsRkPIt4oFOUM4";

module.exports = async (req, res) => {
  // Google's terms don't allow review content to be cached
  res.setHeader("Cache-Control", "no-store");

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return res.status(500).json({ error: "GOOGLE_PLACES_API_KEY is not set in Vercel" });

  try {
    const r = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(PLACE_ID.trim())}?languageCode=en-AU`,
      {
        headers: {
          "X-Goog-Api-Key": key.trim(),
          "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
        },
      }
    );
    const data = await r.json();
    if (!r.ok) {
      console.error("Google Places error:", JSON.stringify(data.error || data));
      return res.status(502).json({ error: "Google error", status: (data.error && data.error.status) || r.status });
    }
    return res.status(200).json({
      rating: data.rating,
      totalReviews: data.userRatingCount,
      googleUrl: data.googleMapsUri,
      reviews: (data.reviews || []).map((v) => ({
        author: (v.authorAttribution && v.authorAttribution.displayName) || "Google user",
        authorUrl: (v.authorAttribution && v.authorAttribution.uri) || "",
        photo: (v.authorAttribution && v.authorAttribution.photoUri) || "",
        rating: v.rating,
        text: (v.text && v.text.text) || "",
        when: v.relativePublishTimeDescription || "",
        url: v.googleMapsUri || "",
      })),
    });
  } catch (err) {
    console.error("Reviews fetch failed:", err);
    return res.status(500).json({ error: "Could not load reviews" });
  }
};
