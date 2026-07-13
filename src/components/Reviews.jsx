function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      image: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      comment: "Amazing quality products and fast delivery!",
    },
    {
      id: 2,
      name: "Priya Patel",
      image: "https://i.pravatar.cc/150?img=1",
      rating: 4,
      comment: "Good collection and reasonable prices.",
    },
    {
      id: 3,
      name: "Amit Kumar",
      image: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      comment: "Loved the T-shirt quality. Will order again.",
    },
  ];

  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <img
              src={review.image}
              alt={review.name}
              className="review-avatar"
            />
            <h3>{review.name}</h3>
            <p>{"⭐".repeat(review.rating)}</p>
            <p>{review.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
