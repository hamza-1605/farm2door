import React from 'react';
import {
  Leaf,
  Hammer,
  BadgePercent,
  Truck,
  ShieldCheck,
  Headphones,
  // banknote
} from 'lucide-react';

const features = [
  {
    icon: <Leaf color="#28a745" size={36} />,
    title: 'Fresh Farm Products',
    description: 'Get dairy, poultry, vegetables & fruits directly from trusted local farms.',
  },
  {
    icon: <Hammer color="#28a745" size={36} />,
    title: 'Farming Tools & Machinery',
    description: 'Buy top-quality farming equipment, tools, and accessories for your field.',
  },
  {
    icon: <BadgePercent color="#28a745" size={36} />,
    title: 'Free Delivery!',
    description: 'Enjoy Free Deliveries off your first purchase of under Rs.5000 & all other purchases under Rs.2000 — no promo code needed!',
  },
  {
    icon: <Truck color="#28a745" size={36} />,
    title: 'Quick & Reliable Delivery',
    description: 'Get products delivered to your doorstep with freshness and speed guaranteed.',
  },
  {
    icon: <ShieldCheck color="#28a745" size={36} />,
    title: 'Premium Quality Assured',
    description: 'All items are verified, hygienically packed, and quality-checked before dispatch.',
  },
  {
    icon: <Headphones color="#28a745" size={36} />,
    title: '24/7 Customer Support',
    description: 'We’re here for you anytime, anywhere. Reach out to us via chat, call, or email.',
  },
];

export default function FeatureGrid() {
  return (
    <div className="container py-4">
      <h2 className="text-center mb-5">Why Shop with Farm2Door?</h2>
      <div className="row g-4">
        {features.map((feature, index) => (
          <div className="col-sm-6 col-lg-4" key={index}>
            <div className="card h-100 shadow-sm border-0 rounded-4 text-center p-4">
              <div className="mb-3 d-flex justify-content-center">{feature.icon}</div>
              <h6 className="fw-bold mb-2">{feature.title}</h6>
              <p className="text-muted small">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}