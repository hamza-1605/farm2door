import React, { useState } from "react";

const blogPosts = [
  {
    id: 1,
    title: "Why Choose Organic?",
    image: "data:image/jpeg;base64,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",
    summary: "Learn the health and environmental benefits of organic farming.",
    content: `
Organic farming focuses on nurturing the soil, avoiding harmful chemicals, and creating a more sustainable food system. Choosing organic means choosing to protect the environment and your health. Farm2Door partners with certified farms to ensure that all produce is free from synthetic pesticides, antibiotics, and GMOs.

Eating organic can reduce your exposure to toxins and often provides higher nutritional value. Organic practices also contribute to better water conservation, soil health, and biodiversity. When you buy from Farm2Door, you're not just getting fresh food—you’re supporting a system that respects nature and your well-being.`
  },
  {
    id: 2,
    title: "Farm-to-Table Journey: How Your Food Reaches You",
    image: "https://cdn-cms.orchidsinternationalschool.com/media/farming.jpg",
    summary: "Discover the path your produce takes from our farms to your door.",
    content: `
At Farm2Door, every product has a story. Our farm-to-door model ensures that fruits and vegetables are harvested at their peak and delivered within 24-48 hours. From sorting and packaging to eco-friendly transport, we eliminate middlemen to bring you the freshest produce.

This transparency builds trust. You know who grows your food, where it comes from, and the sustainable practices used throughout. It’s fresher, healthier, and more environmentally responsible.`
  },
  {
    id: 3,
    title: "Home Gardening Tips from Our Farmers",
    image: "https://images.unsplash.com/photo-1589927986089-35812388d1f4",
    summary: "Start your own vegetable garden with tips from Farm2Door's farmers.",
    content: `
Home gardening is therapeutic, rewarding, and a smart way to supplement your groceries. Start with easy-to-grow crops like tomatoes, mint, or lettuce. Ensure your soil has the right mix of compost and organic matter.

Water consistently, give plants enough sunlight, and avoid over-fertilizing. Farm2Door farmers recommend rotating crops seasonally and using natural pest deterrents like neem oil or garlic spray. Happy planting!`
  }
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);

  if (selectedPost) {
    return (
      <div className="container my-5">
        <button className="btn btn-outline-success mb-4" onClick={() => setSelectedPost(null)}>
          ← Back to Blogs
        </button>

        <div className="row">
          <div className="col-md-5">
            <img src={selectedPost.image} alt={selectedPost.title} className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-7">
            <h2 className="text-success mb-3">{selectedPost.title}</h2>
            <p style={{ textAlign: "justify", whiteSpace: "pre-line" }}>{selectedPost.content}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="text-success text-center mb-4">Farm2Door Blog</h2>
      <div className="row">
        {blogPosts.map((post) => (
          <div className="col-md-4 mb-4 d-flex" key={post.id}>
            <div className="card shadow-sm flex-fill">
              <img
                src={post.image}
                className="card-img-top"
                alt={post.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">{post.summary}</p>
                <button
                  className="btn btn-success mt-auto"
                  onClick={() => setSelectedPost(post)}
                >
                  Read More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
