import { useState } from 'react';
import { Star } from 'lucide-react';

const FeedbackForm = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    console.log({ rating, reviewText });
  };

  return (
    <form action="" className="glass-card p-10 animate-in zoom-in-95 duration-300">
      <div>
        <h3 className="text-headingColor text-[16px] leading-6 font-semibold mb-4 mt-0">
          How would you rate the overall experience?*
        </h3>

        <div className="flex gap-2">
          {[...Array(5).keys()].map((_, index) => {
            const ratingValue = index + 1;
            return (
              <button
                key={ratingValue}
                type="button"
                className={`${
                  ratingValue <= (hover || rating) ? 'text-yellowColor' : 'text-gray-200'
                } bg-transparent border-none outline-none cursor-pointer text-[22px] transition-all duration-200 hover:scale-125`}
                onClick={() => setRating(ratingValue)}
                onMouseEnter={() => setHover(ratingValue)}
                onMouseLeave={() => setHover(rating)}
                onDoubleClick={() => {
                  setRating(0);
                  setHover(0);
                }}
              >
                <Star size={30} fill={ratingValue <= (hover || rating) ? 'currentColor' : 'none'} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-headingColor text-[16px] leading-6 font-semibold mb-4 mt-0">
          Share your feedback or suggestions*
        </h3>

        <textarea
          className="input-field min-h-[150px] resize-none"
          rows="5"
          placeholder="Write your message"
          onChange={(e) => setReviewText(e.target.value)}
        ></textarea>
      </div>

      <button type="submit" onClick={handleSubmitReview} className="btn btn-primary mt-8">
        Submit Feedback
      </button>
    </form>
  );
};

export default FeedbackForm;
