import React from "react";

const AboutUs = () => {
  return (
    <div className="container py-5">
      <h1 className="text-success text-center mb-5">About Farm2Door</h1>

      {/* Mission Section */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="data:image/jpeg;base64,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"
            alt="Mission"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
          <h4 className="text-success">🌿 Our Mission</h4>
          <p>
            At <strong>Farm2Door</strong>, our mission is to connect local farms to families through
            technology, trust, and sustainability. We deliver farm-fresh, organic produce to your
            doorstep, support small farmers, and promote a healthier planet.
          </p>
        </div>
      </div>

      {/* Who We Are */}
      <div className="row align-items-center mb-5 flex-md-row-reverse">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1589440364034-3ac07454e0b8"
            alt="Team"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
          <h4 className="text-success">🚜 Who We Are</h4>
          <p>
            We are a dedicated team of agriculture experts, developers, and eco-conscious innovators
            working to bridge the gap between growers and consumers. Our goal is to ensure everyone
            has access to healthy, chemical-free food while empowering our farmers.
          </p>
        </div>
      </div>

      {/* What Makes Us Different */}
      <div className="mb-5">
        <h4 className="text-success mb-4 text-center">🌱 What Makes Us Different</h4>
        <div className="row g-4">
          {[
            {
              icon: "https://cdn-icons-png.flaticon.com/512/4269/4269743.png",
              title: "Farm-to-Table Freshness",
              desc: "Direct delivery from the farm ensures unmatched freshness and taste.",
            },
            {
              icon: "https://cdn-icons-png.flaticon.com/512/2981/2981017.png",
              title: "Complete Transparency",
              desc: "Track your food’s journey from seed to plate with verified farm info.",
            },
            {
              icon: "https://cdn-icons-png.flaticon.com/512/3081/3081648.png",
              title: "Empowering Local Farmers",
              desc: "Supporting small growers with fair prices and direct selling tools.",
            },
            {
              icon: "https://cdn-icons-png.flaticon.com/512/3317/3317310.png",
              title: "Eco-Friendly Packaging",
              desc: "We use recyclable and biodegradable packaging to protect the planet.",
            },
            {
              icon: "https://cdn-icons-png.flaticon.com/512/4251/4251545.png",
              title: "Urban Garden Kits",
              desc: "Grow your own herbs and veggies at home with our DIY garden kits.",
            },
            {
              icon: "https://cdn-icons-png.flaticon.com/512/4269/4269951.png",
              title: "Tech for Sustainability",
              desc: "Smart tech ensures efficiency, traceability, and minimal food waste.",
            },
          ].map((item, idx) => (
            <div className="col-md-4" key={idx}>
              <div
                className="border rounded p-4 h-100 shadow-sm text-center bg-white transition hover-shadow"
                style={{ transition: "transform 0.3s", cursor: "pointer" }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                <img src={item.icon} alt={item.title} className="mb-3" style={{ height: "60px" }} />
                <h6 className="text-success">{item.title}</h6>
                <p className="text-muted small">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Impact */}
      <div className="mb-5">
        <h4 className="text-success mb-3">🌍 Our Impact</h4>
        <div className="row text-center">
          <div className="col-md-3 col-6 mb-3">
            <h3>30+</h3>
            <p>Local Farms Supported</p>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <h3>5000+</h3>
            <p>Orders Delivered</p>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <h3>20+</h3>
            <p>Urban Gardens Started</p>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <h3>70%</h3>
            <p>Women-Led Farms</p>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      {/* Testimonials - Custom Design */}
      <div className="mb-5">
  <h4 className="text-success mb-4 text-center">💬 What Our Customers Say</h4>
  <div className="row g-4">
    {[
      {
        name: "Hina A.",
        location: "Islamabad",
        quote:
          "I love how fresh the vegetables are! It’s like having a farmer’s market at my doorstep.",
        image: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
      },
      {
        name: "Rizwan K.",
        location: "Lahore",
        quote:
          "Finally, a reliable way to support Pakistani farmers and eat better at the same time.",
        image: "https://cdn-icons-png.flaticon.com/512/2922/2922506.png",
      },
      {
        name: "Fatima Z.",
        location: "Karachi",
        quote:
          "Their eco packaging and local sourcing make them my go-to for organic groceries.",
        image: "https://cdn-icons-png.flaticon.com/512/2922/2922656.png",
      },
      {
        name: "Usman T.",
        location: "Faisalabad",
        quote:
          "Farm2Door has changed how we shop. I trust them for my family’s health and our local economy.",
        image: "https://cdn-icons-png.flaticon.com/512/219/219970.png",
      },
      {
        name: "Zara M.",
        location: "Rawalpindi",
        quote:
          "Their urban garden kits are amazing. I grow my own mint and lettuce right on my balcony!",
        image: "https://cdn-icons-png.flaticon.com/512/2922/2922561.png",
      },
      {
        name: "Ahmed B.",
        location: "Multan",
        quote:
          "Impressed by the quality and timely delivery. Everything feels just-picked!",
        image: "https://cdn-icons-png.flaticon.com/512/2922/2922515.png",
      },
    ].map((user, idx) => (
      <div className="col-md-6 col-lg-4" key={idx}>
        <div
          className="border rounded p-4 h-100 shadow-sm bg-white transition hover-shadow"
          style={{ transition: "transform 0.3s", cursor: "pointer" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <div className="d-flex align-items-center mb-3">
            <img
              src={user.image}
              alt={user.name}
              className="rounded-circle me-3"
              style={{ width: "50px", height: "50px" }}
            />
            <div>
              <h6 className="mb-0 text-success">{user.name}</h6>
              <small className="text-muted">{user.location}</small>
            </div>
          </div>
          <p className="text-muted small fst-italic">“{user.quote}”</p>
        </div>
      </div>
    ))}
  </div>
</div>



      {/* Work With Us */}
      <div className="mb-5">
        <h4 className="text-success mb-3">🤝 Work With Us</h4>
        <p>
          Are you a local farmer, garden enthusiast, or eco-product seller? We'd love to hear from
          you! Join our growing network of change-makers dedicated to sustainability and health.
        </p>
        <p>
          📧 <strong>Email us:</strong>{" "}
          <a href="mailto:partner@farm2door.pk">partner@farm2door.pk</a>
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
