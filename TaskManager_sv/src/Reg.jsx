import React, { useRef, useState } from "react";
import axios from "axios";

export default function Reg() {
  let nameref = useRef();
  let emailref = useRef();
  let contactref = useRef();
  let passwordref = useRef();
  let cpasswordref = useRef();

  const apiUrl = import.meta.env.VITE_API_URL;
  const [message, setMessage] = useState("");

  const regester = async () => {
    try {
      const name = nameref.current.value;
      const email = emailref.current.value;
      const contact = contactref.current.value;
      const pass = passwordref.current.value;
      const cpass = cpasswordref.current.value;

      if (!name || !email || !contact || !pass || !cpass) {
        setMessage("Please fill all fields!");
        return;
      }

      if (pass !== cpass) {
        setMessage("Password does not match!");
        return;
      }

      const reqdata = {
        name,
        email,
        contact,
        pass,
        
      };

      const response = await axios.post(`${apiUrl}reg/`, reqdata);

      console.log(response.data);
      setMessage("Registered successfully!");

      nameref.current.value = "";
      emailref.current.value = "";
      contactref.current.value = "";
      passwordref.current.value = "";
      cpasswordref.current.value = "";

    } catch (error) {
      console.log(error.response?.data || error.message);
      setMessage(
        error.response?.data?.message || "Something went wrong!"
      );
    }
  };

  return (
    <div className="min-h-screen from-blue-50 via-white to-cyan-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">

        {/* Header */}
        <div className="text-center mb-8">
          

          <p className="text-gray-500 mt-2 text-sm">
            Register yourself to get started
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              ref={nameref}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              ref={emailref}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contact Number
            </label>

            <input
              type="tel"
              placeholder="Enter contact number"
              ref={contactref}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              ref={passwordref}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              ref={cpasswordref}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Message */}
          {message && (
            <p className={`text-center text-sm font-medium ${
              message === "Registered successfully!"
                ? "text-green-600"
                : "text-red-500"
            }`}>
              {message}
            </p>
          )}

          {/* Submit Button */}
          <button
            onClick={regester}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold py-3 rounded-xl shadow-lg shadow-blue-200 transition duration-300"
          >
            Create Account
          </button>

        </div>

        {/* Footer */}
        <div className="text-center mt-7 text-sm text-gray-500">
          Already have an account?
          <span className="text-blue-600 font-semibold cursor-pointer hover:underline ml-1">
            Login
          </span>
        </div>

      </div>
    </div>
  );
}