import "./Destination.css";
import destination1 from "../assets/images/destination1.jpg";
import destination2 from "../assets/images/destination2.jpg";
import destination3 from "../assets/images/destination3.jpg";
import destination4 from "../assets/images/destination4.jpg";
import destination5 from "../assets/images/destination5.jpg";
import destination6 from "../assets/images/destination6.jpg";

const places = [
  {
    name: "Goa",
    image:destination3,
    desc: "Golden beaches, vibrant nightlife and stunning sunsets."
  },
  {
    name: "Manali",
    image:destination5,
    desc: "Snow-capped mountains and peaceful valleys."
  },
  {
    name: "Jaipur",
    image:destination4,
    desc: "Royal forts, palaces and colorful markets."
  },
  {
    name: "Kerala",
    image:destination2,
    desc: "Backwaters, greenery and houseboats."
  },
  {
    name: "Uttrakhand",
    image:destination1,
    desc: "Experience breathtakin' Himalayan views, waterfalls, thrilling adventures, and spiritual destinations."
  },
  {
    name: "Sikkim",
    image:destination6,
    desc: "Snow-capped peaks, monasteries and biodiversity."
  }
];

function Destination() {
  return (
    <section className="destination" id="destination">

      <h2>Popular Destinations</h2>

      <div className="cards">

        {places.map((item,index)=>(
          <div className="card" key={index}>

            <img src={item.image} alt={item.name}/>

            <div className="content">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Destination;