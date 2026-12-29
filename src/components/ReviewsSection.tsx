import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Star } from 'lucide-react';
import {
  INITIAL_REVIEWS,
  PROPERTY_INFO,
  RATING_BREAKDOWN,
  type ReviewItem,
} from '../data/siteData';

const STORAGE_KEY = 'kashliwal_sadan_user_reviews_v1';

function StarDisplay({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const iconCls = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((value) => {
        const filled = rating >= value;
        const half = !filled && rating >= value - 0.5;
        return (
          <Star
            key={value}
            className={`${iconCls} shrink-0 ${
              filled
                ? 'fill-[#9A6B26] text-[#9A6B26]'
                : half
                ? 'fill-[#9A6B26]/50 text-[#9A6B26]'
                : 'fill-transparent text-[#C8C4BC]'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export function ReviewsSection() {
  const [userReviews, setUserReviews] = useState<ReviewItem[]>([]);
  const [showForm, setShowForm] = useState(true);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setUserReviews(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in private contexts
    }
  }, []);

  const allReviews = [...userReviews, ...INITIAL_REVIEWS];
  const totalReviewCount = PROPERTY_INFO.baseReviewCount + userReviews.length;
  const userRatingSum = userReviews.reduce((acc, item) => acc + item.rating, 0);
  const liveAverage =
    (PROPERTY_INFO.baseRating * PROPERTY_INFO.baseReviewCount + userRatingSum) /
    totalReviewCount;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName) {
      setError('Please enter your name before submitting.');
      return;
    }
    if (rating < 1 || rating > 5) {
      setError('Please select a star rating from 1 to 5.');
      return;
    }
    if (trimmedComment.length < 8) {
      setError('Please share a short comment (at least 8 characters).');
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });

    const newReview: ReviewItem = {
      id: `guest-${Date.now()}`,
      author: trimmedName,
      rating,
      date: formattedDate,
      stayContext: 'Submitted on website',
      comment: trimmedComment,
      source: 'guest',
    };

    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Keep working in-memory if localStorage is unavailable
    }

    setName('');
    setRating(0);
    setHoverRating(0);
    setComment('');
    setError('');
    setSubmittedSuccess(true);
  };

  return (
    <section id="reviews" className="border-b border-[#E5E3DE] bg-[#F1EFEA]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-[#1C1B19]">
              Guest Reviews &amp; Ratings
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57534E]">
              Honest feedback from travellers and pilgrims who have stayed at Kashliwal Sadan.
            </p>
          </div>
          <a
            href={PROPERTY_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start md:self-auto text-sm font-medium text-[#1F4A38] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>View on Google Maps</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Summary + Write a Review Split */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Rating Summary Card */}
          <div className="rounded-xl border border-[#E5E3DE] bg-white p-6 lg:col-span-5">
            <div className="flex items-end gap-3">
              <span className="font-serif text-5xl font-semibold leading-none text-[#1C1B19] tabular-nums">
                {liveAverage.toFixed(1)}
              </span>
              <span className="pb-1 text-base text-[#6E6A63] tabular-nums">/ 5</span>
            </div>

            <div className="mt-3">
              <StarDisplay rating={liveAverage} size="md" />
            </div>

            <p className="mt-2 text-sm text-[#57534E] tabular-nums">
              {userReviews.length === 0
                ? `Based on ${PROPERTY_INFO.baseReviewCount} Google Maps reviews`
                : `Based on ${PROPERTY_INFO.baseReviewCount} Google Maps reviews and ${userReviews.length} new guest ${userReviews.length === 1 ? 'review' : 'reviews'}`}
            </p>

            {/* Clean Rating Distribution */}
            <div className="mt-6 space-y-2.5 border-t border-[#F1EFEA] pt-5">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-10 shrink-0 font-medium text-[#1C1B19] tabular-nums">
                    {row.stars} star
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EFECE7]">
                    <div
                      className="h-full rounded-full bg-[#9A6B26]"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="w-8 shrink-0 text-right text-[#6E6A63] tabular-nums">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-4 py-2 text-sm font-semibold text-[#1C1B19] transition-colors hover:border-[#1F4A38] hover:text-[#1F4A38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4A38]"
            >
              {showForm ? 'Hide Review Form' : 'Write a Review'}
            </button>
          </div>

          {/* Interactive Write a Review Form */}
          {showForm && (
            <div className="rounded-xl border border-[#E5E3DE] bg-white p-6 lg:col-span-7">
              <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                Write a Review
              </h3>
              <p className="mt-1 text-sm text-[#57534E]">
                Share your experience to help future pilgrims plan their stay. Your review appears immediately below.
              </p>

              {submittedSuccess && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#C9DBD2] bg-[#EDF3F0] p-3.5 text-sm text-[#163629]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4A38]" aria-hidden="true" />
                  <span>
                    Thank you! Your review has been added to the guest list below.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-sm font-medium text-[#1C1B19]"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submittedSuccess) setSubmittedSuccess(false);
                    }}
                    placeholder="e.g., Amit Sharma"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#8A857C] focus:border-[#1F4A38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4A38]/15"
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#1C1B19]">
                    Star Rating
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Select star rating"
                    className="mt-1.5 flex items-center gap-1"
                  >
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = (hoverRating || rating) >= value;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                          onClick={() => {
                            setRating(value);
                            if (submittedSuccess) setSubmittedSuccess(false);
                          }}
                          onMouseEnter={() => setHoverRating(value)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#1F4A38]"
                        >
                          <Star
                            className={`h-7 w-7 transition-colors ${
                              active
                                ? 'fill-[#9A6B26] text-[#9A6B26]'
                                : 'fill-transparent text-[#C8C4BC]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                    {rating > 0 && (
                      <span className="ml-2 text-xs font-medium text-[#57534E] tabular-nums">
                        {rating} / 5 selected
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="block text-sm font-medium text-[#1C1B19]"
                  >
                    Your Comment
                  </label>
                  <textarea
                    id="review-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value);
                      if (submittedSuccess) setSubmittedSuccess(false);
                    }}
                    placeholder="Share a brief note about cleanliness, location, parking, or staff helpfulness."
                    className="mt-1.5 block w-full rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#8A857C] focus:border-[#1F4A38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4A38]/15"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#8B2C24]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#1F4A38] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163629] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4A38]"
                >
                  Post Review
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Guest Review Cards Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {allReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-xl border border-[#E5E3DE] bg-white p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-base font-semibold text-[#1C1B19]">
                    {review.author}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#6E6A63]">
                    {review.stayContext} · {review.date}
                  </p>
                </div>
                <StarDisplay rating={review.rating} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#44403C]">
                “{review.comment}”
              </p>

              <p className="mt-auto pt-4 text-xs text-[#6E6A63]">
                {review.source === 'google' ? 'Google Maps review' : 'Guest review · Added just now'}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
