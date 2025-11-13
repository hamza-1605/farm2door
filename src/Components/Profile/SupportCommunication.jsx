// Support.jsx
import React, { useEffect, useRef, useState } from "react"; 
import { toast } from "react-toastify";

const Support = () => {
  const [messages, setMessages] = useState([]);
  const [feedback, setFeedback] = useState("");

  const [hasSeenMessages, setHasSeenMessages] = useState(false);
  const messageContainerRef = useRef(null);
  
  const token = sessionStorage.getItem("token");

  // ✅ Fetch user's own notifications
  const fetchMessages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notifications/my", {
        headers: { Authorization: token }
      });

      if (!res.ok) throw new Error("Failed to load notifications");

      const data = await res.json();
      setMessages(data);
    } 
    catch (err) {
      console.error("Failed to load notifications.");
      console.error(err);
    }
  };

  // ✅ Mark all as read (when user leaves the page)
  const markAllAsRead = async () => {
    try {
      await fetch("http://localhost:5000/api/notifications/mark-as-read", {
        method: "PATCH",
        headers: { Authorization: token }
      });

      // 🔔 Immediately update local state
      setMessages((prev) =>
        prev.map((msg) => ({
          ...msg,
          unread: false,
        }))
      );
    } 
    catch (err) {
      console.error("Error marking notifications as read:", err);
    }
  };

  useEffect(() => {
    fetchMessages();

    // Set timer to auto-mark as seen after 5 seconds
    const timer = setTimeout(() => {
      if (!hasSeenMessages) {
        setHasSeenMessages(true);
        markAllAsRead();
      }
    }, 5000);

    // Scroll detection
    const handleScroll = () => {
      if (!hasSeenMessages) {
        setHasSeenMessages(true);
        markAllAsRead();
      }
    };

    const messageContainer = messageContainerRef.current;
    if (messageContainer) {
      messageContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      clearTimeout(timer);
      if (messageContainer) {
        messageContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, [hasSeenMessages]);

  
  // ✅ Submit feedback
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token
        },
        body: JSON.stringify({ message: feedback })
      });

      if (!res.ok) throw new Error("Failed to submit feedback");

      toast.success("Thank you for your feedback! Feedback submitted!");

      setFeedback(""); // Clear input
      
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit feedback.");
    }
  };

  return (
    <div className="container mt-4">
      
      {/* Message Center */}
      <h5 className="mb-3">Message Center</h5>

      <div className="card mb-4">
        <div className="card-body">
          {messages.length === 0 ? (
            <p className="text-muted">No messages yet.</p>
          ) : (
            <div
              className="message-scroll-container"
              ref={messageContainerRef} // Connect the scroll detection here
              style={{ maxHeight: '200px', overflowY: 'auto', paddingRight: '10px' }}
            >
              {messages.map((msg, index) => (
                <div
                  key={msg._id}
                  className={`d-flex align-items-center py-2 ${index !== messages.length - 1 ? 'border-bottom' : ''}`}
                >
                  {msg.unread && (
                    <span
                      className="me-2"
                      style={{ width: '8px', height: '8px', backgroundColor: 'red', borderRadius: '50%' }}
                    ></span>
                  )}
                  <div>
                    <strong>{msg.sender}</strong>: {msg.message}
                  </div>
                </div>
              ))}
            </div>

          )}
        </div>
      </div>




      {/* Feedback Form */}
      <h5>Leave Feedback</h5>

      <div className="card">
        <div className="card-body">
          <form onSubmit={handleFeedbackSubmit}>
            <div className="mb-3">
              <label className="form-label">Your Review</label>
              <textarea
                className="form-control"
                rows="3"
                value={feedback}
                placeholder="Leave a feedback, review or any suggestion!"
                onChange={(e) => setFeedback(e.target.value)}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-success" disabled={feedback.length===0}>
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Support;
