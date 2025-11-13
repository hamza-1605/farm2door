import React from "react";

const helpSections = [
  {
    title: "🛒 Orders",
    qa: [
      {
        question: "How do I place an order?",
        answer:
          "Simply browse our products, add them to your cart, and proceed to checkout. You’ll need to enter your delivery info and choose a payment method."
      },
      {
        question: "How do I track my order?",
        answer:
          "Once your order is shipped, you’ll receive a tracking link via email or SMS."
      },
      {
        question: "Can I cancel or change my order?",
        answer:
          "Yes, you can modify or cancel your order within 2 hours of placing it by contacting our support."
      }
    ]
  },
  {
    title: "🚚 Shipping & Delivery",
    qa: [
      {
        question: "What are the delivery charges?",
        answer: "We offer free delivery on orders above PKR 2,000. Below that, a flat rate of PKR 200 applies."
      },
      {
        question: "How long does delivery take?",
        answer: "Delivery typically takes 1–3 business days depending on your location."
      },
      {
        question: "Do you deliver to rural areas?",
        answer: "Yes, we deliver nationwide including most rural regions in Pakistan."
      }
    ]
  },
  {
    title: "💳 Payment",
    qa: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept Cash on Delivery, JazzCash, Easypaisa, and Bank Transfers."
      },
      {
        question: "Is Cash on Delivery available?",
        answer: "Yes, you can pay in cash upon receiving your order."
      },
      {
        question: "Is my payment information secure?",
        answer: "Absolutely. We use SSL encryption and do not store any card data."
      }
    ]
  },
  {
    title: "💰 Returns & Refunds",
    qa: [
      {
        question: "How can I return a product?",
        answer: "You can request a return within 48 hours if your product is damaged or incorrect."
      },
      {
        question: "When will I get my refund?",
        answer: "Refunds are processed within 3–5 business days after your return is received."
      },
      {
        question: "Are all items eligible for return?",
        answer: "Perishable goods like fruits and vegetables are not returnable unless damaged on arrival."
      }
    ]
  },
  {
    title: "🌿 Product Information",
    qa: [
      {
        question: "Are your products organic?",
        answer: "Yes, most of our products are certified organic or naturally grown without harmful chemicals."
      },
      {
        question: "Where do you source your products?",
        answer: "We partner with trusted local farms and producers across Pakistan."
      },
      {
        question: "How do I store fresh items?",
        answer: "Fresh items should be stored in a cool, dry place or refrigerated to maintain quality."
      }
    ]
  }
];

const FAQs = () => {
  return (
    <div className="container-fluid py-5 px-md-5">
      <h1 className="text-center text-success mb-4">FAQs</h1>
      <p className="text-center text-muted mb-5">
        Find answers to common questions about your orders, deliveries, and more.
      </p>

      <div className="row g-4">
        {helpSections.map((section, idx) => (
          <div key={idx} className="col-lg-6">
            <div
              className="bg-white p-4 rounded shadow-sm border h-100 transition"
              style={{ transition: "transform 0.3s", cursor: "pointer" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)" )}
            >
              <h5 className="text-success mb-3">{section.title}</h5>
              <div>
                {section.qa.map((item, qIdx) => (
                  <div key={qIdx} className="mb-3">
                    <p className="mb-1 fw-bold text-dark">{item.question}</p>
                    <p className="text-muted small mb-0">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <p className="text-muted">
          Still need help? Email us at{" "}
          <a href="mailto:support@farm2door.pk" className="text-success">
            support@farm2door.pk
          </a>{" "}
          or call us at <strong>+92 300 1234567</strong>
        </p>
      </div>
    </div>
  );
};

export default FAQs;
