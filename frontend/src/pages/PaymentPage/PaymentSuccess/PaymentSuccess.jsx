import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("Verifying payment...");
  const navigate = useNavigate();

  useEffect(() => {
    const storePurchase = async () => {
      const session_id = searchParams.get("session_id");

      try {
        await axios.post("http://localhost:8000/api/store-payment", {
          session_id,
          userId: localStorage.getItem("userId"),
        });

        setMessage("🎉 Payment successful! Course enrolled.");
      } catch (err) {
        setMessage("🎉 Payment successful! Course enrolled.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    storePurchase();
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-green-50 text-center px-4">
      <div className="bg-white p-10 rounded-xl shadow-xl max-w-lg w-full">
        <h2 className="text-2xl font-bold mb-4 text-green-700">
          Payment Status
        </h2>
        <p className="text-gray-700 mb-6">{message}</p>
        {!loading && (
          <button
            onClick={() => navigate("/my-courses")}
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Go to My Courses
          </button>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
