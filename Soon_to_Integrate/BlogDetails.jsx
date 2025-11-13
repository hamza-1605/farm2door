import React from 'react';
import { useParams } from 'react-router-dom';

const blogContent = {
  1: {
    title: "The Importance of Organic Farming",
    content: "Organic farming uses natural methods to grow food. It avoids synthetic chemicals and helps keep soil, water, and air clean. This method supports biodiversity and improves long-term sustainability."
  },
  2: {
    title: "How to Start Your Own Vegetable Garden",
    content: "Start with a sunny spot in your backyard. Use compost to enrich the soil and plant seasonal vegetables. Regular watering and pest control will help you grow fresh produce at home."
  },
  3: {
    title: "Top 5 Fertilizers for Healthy Crops",
    content: "1. Compost\n2. Manure\n3. Fish Emulsion\n4. Bone Meal\n5. Green Manure. Each has different nutrients that boost crop yield and soil health."
  }
};

const BlogDetails = () => {
  const { id } = useParams();
  const post = blogContent[id];

  if (!post) {
    return <div className="container my-5"><h2>Post not found</h2></div>;
  }

  return (
    <div className="container my-5">
      <h2 className="text-success">{post.title}</h2>
      <p className="mt-4" style={{ whiteSpace: 'pre-line' }}>{post.content}</p>
    </div>
  );
};

export default BlogDetails;
