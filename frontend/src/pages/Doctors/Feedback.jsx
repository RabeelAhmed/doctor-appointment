import { useState } from 'react';
import { Star } from 'lucide-react';
import FeedbackForm from './FeedbackForm';
import { formatDate } from '../../utils/formatDate';

const Feedback = ({ reviews, totalRating }) => {
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-5 duration-500">
      <div className="mb-[50px]">
        <h4 className="text-[20px] leading-[30px] font-bold text-headingColor dark:text-slate-100 mb-[30px]">
          All reviews ({totalRating || 0})
        </h4>

        {reviews?.length === 0 ? (
          <p className="text-textColor dark:text-slate-500 italic">No reviews yet for this doctor.</p>
        ) : (
          reviews?.map((review, index) => (
            <div key={index} className="flex justify-between gap-10 mb-[30px] glass-card p-6 dark:bg-slate-800/50">
              <div className="flex gap-3">
                <figure className="w-12 h-12 rounded-full border-2 border-primaryColor/10 bg-primaryColor/5 flex items-center justify-center text-primaryColor font-bold overflow-hidden">
                  {review?.user?.photo ? (
                    <img src={review.user.photo} alt="" className="w-full h-full object-cover" />
                  ) : (
                    review?.user?.name?.charAt(0) || 'U'
                  )}
                </figure>
                <div>
                  <h5 className="text-[16px] leading-6 text-primaryColor font-bold">
                    {review?.user?.name || 'Anonymous User'}
                  </h5>
                  <p className="text-[14px] leading-6 text-textColor dark:text-slate-500">
                    {formatDate(review?.createdAt)}
                  </p>
                  <p className="text__para mt-3 font-medium text-[15px] dark:text-slate-300">
                    {review?.reviewText}
                  </p>
                </div>
              </div>

              <div className="flex gap-1">
                {[...Array(review?.rating || 0).keys()].map((_, index) => (
                  <Star key={index} size={16} className="text-yellowColor fill-yellowColor" />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {!showFeedbackForm && (
        <div className="text-center">
          <button className="btn btn-primary" onClick={() => setShowFeedbackForm(true)}>
            Give Feedback
          </button>
        </div>
      )}

      {showFeedbackForm && <FeedbackForm />}
    </div>
  );
};

export default Feedback;
