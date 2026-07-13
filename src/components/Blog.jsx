
import "./Blog.css";

const blogs = [
  {
    title: "Top 10 Places to Visit in Himachal",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    desc: "Explore breathtaking mountains, waterfalls, valleys, and hidden villages."
  },
  {
    title: "5-Day Goa Travel Guide",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
    desc: "Discover beaches, nightlife, seafood, and exciting water sports."
  },
  {
    title: "Budget Trip to Kashmir",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    desc: "A complete itinerary to explore Kashmir without spending too much."
  }
];

function Blog() {
  return (
    <section className="blog" id="blog">
      <h2>Latest Travel Blogs</h2>

      <div className="blog-container">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>
            <img src={blog.image} alt={blog.title} />
            <div className="blog-content">
              <h3>{blog.title}</h3>
              <p>{blog.desc}</p>
              <button>Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;