import React, { useState, useEffect } from "react";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const handleOpenChatbot = () => {
      setIsOpen(true);
    };

    window.addEventListener('openChatbot', handleOpenChatbot);
    return () => window.removeEventListener('openChatbot', handleOpenChatbot);
  }, []);

  const toggleChat = () => setIsOpen(!isOpen);

  const getSimpleResponse = (message) => {
    const msg = message.toLowerCase();
    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! I'm the NAL assistant. How can I help you with real estate today?";
    }
    if (msg.includes("property") || msg.includes("house")) {
      return "I can help you find properties! Browse our featured listings or use our search filters.";
    }
    if (msg.includes("price") || msg.includes("cost")) {
      return "Check out our EMI calculator to estimate costs, or browse properties by price range.";
    }
    if (msg.includes("agent")) {
      return "Our certified agents are here to help! You can contact them through the agent section.";
    }
    if (msg.includes("what is nal") || msg.includes("about nal")) {
      return "NAL is a real estate platform that helps you to find best properties which are having high RIBIL score.";
    }
    if (msg.includes("ribil") || msg.includes("score")) {
      return "RIBIL score helps you identify high-quality properties with better investment potential and resale value.";
    }
    if (msg.includes("commission") || msg.includes("fee")) {
      return "With NAL Premium, you pay ZERO commission! Connect directly with property owners and save money.";
    }
    if (msg.includes("sell") || msg.includes("list property")) {
      return "List your property on NAL for FREE! Get maximum exposure to genuine buyers and our certified agents.";
    }
    if (msg.includes("agent") || msg.includes("become agent")) {
      return "Join NAL as a certified agent! Access premium tools, verified leads, and grow your real estate business.";
    }
    if (msg.includes("premium") || msg.includes("benefits")) {
      return "NAL Premium gives you access to exclusive properties, direct owner contact, priority support, and advanced filters!";
    }
    if (msg.includes("buy") || msg.includes("purchase")) {
      return "Find your dream home on NAL! Browse verified properties with RIBIL scores and connect directly with owners.";
    }
    if (msg.includes("verified") || msg.includes("genuine")) {
      return "All NAL properties are verified! We ensure genuine listings with proper documentation and RIBIL scoring.";
    }
    if (msg.includes("contact owner") || msg.includes("owner details")) {
      return "With NAL Premium, contact up to 30 property owners directly! No middlemen, no extra charges.";
    }
    if (msg.includes("investment") || msg.includes("roi")) {
      return "NAL's RIBIL score helps you make smart investment decisions with properties having high growth potential.";
    }
    return "Thanks for your message! For detailed assistance, please contact our support team or browse our services.";
    
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { from: "user", text: userMsg }]);
    setInput("");
    setTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const response = getSimpleResponse(userMsg);
      setMessages((prev) => [...prev, { from: "bot", text: response }]);
      setTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#007bff",
          color: "white",
          borderRadius: "50%",
          padding: "15px",
          cursor: "pointer",
          fontSize: "20px",
        }}
        onClick={toggleChat}
      >
        💬
      </div>

      {/* Chat Panel */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            width: "300px",
            height: "400px",
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "10px",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          }}
        >
          {/* Header with Close Button */}
          <div
            style={{
              background: "#007bff",
              color: "white",
              padding: "10px",
              borderTopLeftRadius: "10px",
              borderTopRightRadius: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>NAL Chatbot 🤖</span>
            <button
              onClick={toggleChat}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              ✖
            </button>
          </div>

          <div style={{ flex: 1, padding: "10px", overflowY: "auto" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ marginBottom: "8px", textAlign: msg.from === "user" ? "right" : "left" }}>
                <b>{msg.from === "user" ? "You" : "Bot"}:</b> {msg.text}
              </div>
            ))}
            {typing && <div><i>Bot is typing...</i></div>}
          </div>

          <div style={{ display: "flex", borderTop: "1px solid #ccc" }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type here..."
              style={{ flex: 1, border: "none", padding: "10px" }}
            />
            <button onClick={sendMessage} style={{ padding: "10px", background: "#007bff", color: "white", border: "none" }}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
