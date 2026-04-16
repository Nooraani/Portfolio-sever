import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate=useNavigate();
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
      <h1 className="text-5xl ">DevCraft 🚀</h1>
      <p className="text-lg mb-6">
        Build your developer portfolio in minutes
      </p>

      <button onClick={()=>navigate("/form")}
      className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600">
        Get Started
      </button>
    </div>
  );
};

export default Home;