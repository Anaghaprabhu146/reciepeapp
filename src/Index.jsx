import React from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  // Inline style for the background
  const backgroundStyle = {
    backgroundImage: "url('https://st2.depositphotos.com/1194063/11200/i/950/depositphotos_112008726-stock-photo-herbs-and-spices-with-a.jpg')",
    backgroundSize: "cover",       
    backgroundPosition: "center", 
    backgroundRepeat: "no-repeat", 
    minHeight: "100vh",            
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  };

  // Style for the content card
  const cardStyle = {
    backgroundColor: "rgba(13, 13, 13, 0.85)", // semi-transparent
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(255, 255, 255, 0.92)",
    maxWidth: "600px",
    width: "100%",
    textAlign: "center"
  };

  return (
    <div style={backgroundStyle}>
      <div style={cardStyle}>
        <h1 className="mb-4 text-white"> Welcome to Recipe Book</h1>
        <p className="mb-4 text-white">Click below to manage your recipes!</p>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => navigate("/recipes")}
        >
          Go to Recipes
        </button>
      </div>
    </div>
  );
};

export default Index;
