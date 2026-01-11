import React, { useState, useEffect } from 'react';
import { Star, User } from 'lucide-react';
import { INITIAL_REVIEWS } from '../constants';
import { Review } from '../types';

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    const savedReviews = localStorage.getItem('barber_shop_reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const review: Review = {
      id: Date.now().toString(),
      name: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedReviews = [review, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('barber_shop_reviews', JSON.stringify(updatedReviews));
    setNewReview({ name: '', rating: 5, comment: '' });
    setIsFormVisible(false);
  };

  const renderStars = (count: number) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < count ? 'text-gold-500 fill-current' : 'text-gray-600'}`} 
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-dark-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-2">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white">Client Stories</h3>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reviews.slice(0, 4).map((review) => (
            <div key={review.id} className="bg-dark-800 p-6 rounded-lg border border-dark-700 shadow-lg hover:shadow-gold-500/10 transition-shadow">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-dark-700 rounded-full flex items-center justify-center text-gray-400">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{review.name}</h4>
                  <div className="flex gap-0.5 mt-0.5">
                    {renderStars(review.rating)}
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm italic">"{review.comment}"</p>
              <span className="text-xs text-gray-600 mt-4 block">{review.date}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={() => setIsFormVisible(!isFormVisible)}
            className="px-8 py-3 border border-gold-600 text-gold-500 font-bold rounded hover:bg-gold-600 hover:text-white transition-all uppercase tracking-wider"
          >
            {isFormVisible ? 'Cancel Review' : 'Leave a Review'}
          </button>
        </div>

        {/* Review Form */}
        {isFormVisible && (
          <div className="max-w-md mx-auto mt-12 bg-dark-800 p-8 rounded-lg border border-dark-700 animate-fade-in-up">
            <h4 className="text-xl font-serif text-white mb-6 text-center">Share Your Experience</h4>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Your Name</label>
                <input 
                  type="text" 
                  value={newReview.name}
                  onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                  className="w-full bg-dark-900 border border-dark-700 text-white rounded p-3 focus:outline-none focus:border-gold-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Rating</label>
                <div className="flex gap-2 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewReview({...newReview, rating: star})}
                      className="focus:outline-none"
                    >
                      <Star 
                        className={`w-6 h-6 ${star <= newReview.rating ? 'text-gold-500 fill-current' : 'text-gray-600'}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Comment</label>
                <textarea 
                  value={newReview.comment}
                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  className="w-full bg-dark-900 border border-dark-700 text-white rounded p-3 focus:outline-none focus:border-gold-500 h-24 resize-none"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-gold-600 text-white font-bold py-3 rounded hover:bg-gold-500 transition-colors uppercase"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};