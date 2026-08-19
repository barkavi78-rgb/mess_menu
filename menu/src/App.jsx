import { useState } from "react";
import "./App.css";

function App() {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  const menu = {
    Monday: {
      breakfast: "Idli, Sambar & Chutney",
      lunch: "Rice, Sambar, Poriyal & Curd",
      dinner: "Chapati & Vegetable Kurma",
    },
    Tuesday: {
      breakfast: "Dosa & Chutney",
      lunch: "Lemon Rice, Veg Curry & Curd",
      dinner: "Rice, Dal & Vegetable Fry",
    },
    Wednesday: {
      breakfast: "Pongal & Vada",
      lunch: "Rice, Rasam, Potato Fry & Curd",
      dinner: "Chapati & Paneer Gravy",
    },
    Thursday: {
      breakfast: "Poori & Potato Masala",
      lunch: "Tomato Rice, Veg Curry & Curd",
      dinner: "Rice, Sambar & Beans Fry",
    },
    Friday: {
      breakfast: "Upma & Chutney",
      lunch: "Biryani & Raita",
      dinner: "Dosa & Sambar",
    },
  };

  const submitFeedback = (e) => {
    e.preventDefault();

    if (feedback === "" || rating === 0) {
      alert("Please give a rating and feedback!");
      return;
    }

    const newFeedback = {
      rating: rating,
      text: feedback,
    };

    setFeedbacks([...feedbacks, newFeedback]);
    setFeedback("");
    setRating(0);

    alert("Feedback submitted successfully!");
  };

  return (
    <div className="app">

      <header>
        <h1>🍱 Smart Mess</h1>
        <p>Mess Menu & Feedback System</p>
      </header>

      <section className="menu-section">
        <h2>📅 Weekly Menu</h2>

        <div className="menu-container">
          {Object.entries(menu).map(([day, meals]) => (
            <div className="day-card" key={day}>
              <h3>{day}</h3>

              <p>
                <b>🌅 Breakfast</b><br />
                {meals.breakfast}
              </p>

              <p>
                <b>☀️ Lunch</b><br />
                {meals.lunch}
              </p>

              <p>
                <b>🌙 Dinner</b><br />
                {meals.dinner}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="feedback-section">
        <h2>⭐ Give Your Feedback</h2>

        <form onSubmit={submitFeedback}>

          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                className={star <= rating ? "selected" : ""}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Write your feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />

          <button type="submit">
            Submit Feedback
          </button>

        </form>
      </section>

      <section className="feedback-list">
        <h2>💬 Student Feedback</h2>

        {feedbacks.length === 0 ? (
          <p>No feedback submitted yet.</p>
        ) : (
          feedbacks.map((item, index) => (
            <div className="feedback-card" key={index}>
              <p>⭐ {item.rating}/5</p>
              <p>{item.text}</p>
            </div>
          ))
        )}
      </section>

    </div>
  );
}

export default App;