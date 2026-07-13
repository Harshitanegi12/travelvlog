
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=700&q=80"
          alt="Traveler"
        />
      </div>

      <div className="about-content">
        <h2>About TravelScapes</h2>

        <p>
          Welcome to TravelScapes! This travel blog is all about exploring
          breathtaking destinations, experiencing different cultures, tasting
          local cuisines, and creating unforgettable memories.
        </p>

        <p>
          Whether you're planning a solo adventure, a family vacation, or a
          romantic getaway, you'll find travel guides, tips, itineraries, and
          inspiration here.
        </p>

        <button>Read More</button>
      </div>

    </section>
  );
}

export default About;