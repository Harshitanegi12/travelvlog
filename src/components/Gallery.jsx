import "./Gallery.css";
import goa from "../assets/images/goa.jpg";
import manali from "../assets/images/manali.jpg";
import jaipur from "../assets/images/jaipur.jpg";
import kerala from "../assets/images/kerala.jpg";
import uttrakhand from "../assets/images/uttrakhand.jpg";
import sikkim from "../assets/images/sikkim.jpg";

function Gallery() {
  return (
    <section className="gallery" id="gallery">

      <h2>Travel Gallery</h2>

      <div className="gallery-grid">

        <img src={goa} alt="Goa" />

        <img src={manali} alt="Manali" />

        <img src={jaipur} alt="Jaipur" />

        <img src={kerala} alt="Kerala" />

        <img src={uttrakhand} alt="Uttarakhand" />

        <img src={sikkim} alt="Sikkim" />

      </div>

    </section>
  );
}

export default Gallery;