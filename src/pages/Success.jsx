import React from "react";
import Confetti from "react-confetti";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <>
      <Confetti numberOfPieces={100} gravity={0.08} />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          height: "100vh",
        }}
      >
        <h1>🎉 Order Placed 🎉</h1>

        <img
          src="https://tse3.mm.bing.net/th/id/OIP.rz2VILG4Vtevxa58ZGeH6QHaHa?r=0&pid=Api&h=220&P=0"
          alt="Order Success"
        />

        <button
          style={{
            width: "150px",
            height: "40px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            marginTop: "20px",
          }}
          onClick={() => navigate("/dashboard")}
        >
          Shop More
        </button>
      </div>
    </>
  );
};

export default Success;