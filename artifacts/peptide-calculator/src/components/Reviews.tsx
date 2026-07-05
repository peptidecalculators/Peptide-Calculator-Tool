import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-[#f5b342] text-[#f5b342]" : "text-black/15"}`}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  const average = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <section className="py-16 bg-[#f7f8fb]" data-testid="section-reviews">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-black">
            Trusted by Researchers Nationwide
          </h2>
          <div className="mt-3 flex items-center justify-center gap-2">
            <Stars rating={5} />
            <span className="text-sm font-semibold text-black">{average} out of 5</span>
            <span className="text-sm text-black/50">
              ({reviews.length}+ reviews)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div
              key={review.name}
              data-testid={`card-review-${review.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="rounded-2xl border border-black/10 bg-white p-5 flex flex-col"
            >
              <Stars rating={review.rating} />
              <p className="mt-3 text-sm text-black/70 leading-relaxed flex-1">
                "{review.text}"
              </p>
              <div className="mt-4 pt-3 border-t border-black/5">
                <p className="text-sm font-semibold text-black">{review.name}</p>
                <p className="text-xs text-black/50">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
