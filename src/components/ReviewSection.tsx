import { useState } from "react";
import { Star, ThumbsUp, User, Loader2, Check } from "lucide-react";
import { useReviews } from "../lib/hooks";
import { supabase } from "../lib/supabase";
import { useApp } from "../lib/store";

interface Props {
  targetType: string;
  targetId: string;
}

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          type="button"
          onClick={() => onChange?.(n)}
          onMouseEnter={() => onChange && setHover(n)}
          onMouseLeave={() => onChange && setHover(0)}
          className={onChange ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            className={`h-5 w-5 transition-colors ${n <= (hover || value) ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
          />
        </button>
      ))}
    </div>
  );
}

function averageRating(reviews: any[]): number {
  if (!reviews.length) return 0;
  return reviews.reduce((s, r) => s + (r.rating ?? 0), 0) / reviews.length;
}

export function ReviewSection({ targetType, targetId }: Props) {
  const { session } = useApp();
  const [reviews, loading] = useReviews(targetId);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const avg = averageRating(reviews ?? []);

  const submit = async () => {
    if (!session || rating === 0) return;
    setSubmitting(true);
    await supabase.from("reviews").insert({
      user_id: session.user.id,
      target_type: targetType,
      target_id: targetId,
      rating,
      comment: comment.trim() || null,
    });
    setSubmitted(true);
    setSubmitting(false);
    setRating(0);
    setComment("");
  };

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Reviews</h2>
        {(reviews?.length ?? 0) > 0 && (
          <div className="flex items-center gap-2">
            <StarRating value={Math.round(avg)} />
            <span className="text-sm font-semibold text-slate-800">{avg.toFixed(1)}</span>
            <span className="text-sm text-slate-400">({reviews!.length})</span>
          </div>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map(i => <div key={i} className="h-20 rounded-xl bg-slate-100 animate-pulse" />)}
        </div>
      ) : (reviews?.length ?? 0) === 0 ? (
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-500">
          No reviews yet — be the first to share your experience!
        </div>
      ) : (
        <div className="space-y-4">
          {reviews!.map(r => (
            <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                    <User className="h-4 w-4 text-slate-500" />
                  </div>
                  <span className="text-sm font-medium text-slate-800">{r.user_name ?? "Traveler"}</span>
                </div>
                <StarRating value={r.rating} />
              </div>
              {r.comment && <p className="text-sm text-slate-600">{r.comment}</p>}
              <p className="mt-2 text-xs text-slate-400">{new Date(r.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}

      {session && !submitted && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Write a Review</h3>
          <div className="mb-3">
            <StarRating value={rating} onChange={setRating} />
          </div>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Share your experience..."
            rows={3}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
          />
          <button
            onClick={submit}
            disabled={submitting || rating === 0}
            className="mt-3 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-40 transition-colors"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ThumbsUp className="h-4 w-4" />}
            Submit Review
          </button>
        </div>
      )}

      {submitted && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
          <Check className="h-4 w-4" /> Thanks for your review!
        </div>
      )}
    </div>
  );
}
