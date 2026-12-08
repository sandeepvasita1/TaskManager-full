import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function Verify() {

    const { id } = useParams();
    const apiUrl = import.meta.env.VITE_API_URL;

    const [otp, setOtp] = useState("");
    const [message, setMessage] = useState("");

    const verify = async () => {
        try {
            const response = await axios.post(
                `${apiUrl}reg/verify/${id}`,
                { otp }
            );

            setMessage(response.data.message);
            setOtp("");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Verification failed!"
            );
        }
    };

    return (
        <div className="min-h-screen from-blue-50 to-cyan-100 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

                <div className="text-center mb-6">

                    <div className="text-5xl mb-4">
                        📧
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800">
                        Verify Email
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Enter the OTP sent to your email.
                    </p>

                </div>

                <div>
                    <label className="block font-semibold text-gray-700 mb-2">
                        Enter OTP
                    </label>

                    <input
                        type="text"
                        maxLength="4"
                        value={otp}
                        onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="Enter 4 digit OTP"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 text-center tracking-widest text-xl"
                    />

                    <button
                        onClick={verify}
                        disabled={otp.length !== 4}
                        className="w-full mt-5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-xl transition"
                    >
                        Verify OTP
                    </button>

                    <p className="text-center mt-4 text-sm text-gray-600">
                        {message}
                    </p>

                </div>

            </div>

        </div>
    );
}