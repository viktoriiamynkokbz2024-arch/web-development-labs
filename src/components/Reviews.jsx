import { useEffect, useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/15/comments")
      .then((response) => response.json())
      .then((data) => setReviews(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <section className="bg-white p-6 rounded-xl shadow-md mt-4">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        Відгуки роботодавців
      </h2>

      {reviews.map((review) => (
        <div
          key={review.id}
          className="border p-3 rounded-lg mb-3"
        >
          <h4 className="font-bold">{review.name}</h4>

          <p>{review.body}</p>

          <small>{review.email}</small>
        </div>
      ))}
    </section>
  );
}

export default Reviews;