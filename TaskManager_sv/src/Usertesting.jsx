import React, { useState } from "react";
import axios from "axios";

export default function Usertesting() {
  const [myfile, setMyfile] = useState(null);
  const [mydoc, setMydoc] = useState(null);

  const apiUrl = import.meta.env.VITE_API_URL;

  const uploadUser = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("myfile", myfile);
      formData.append("mydoc", mydoc);

      const response = await axios.post(
        `${apiUrl}user/`,
        formData
      );

      console.log(response.data);

      alert("User Uploaded Successfully");

      setMyfile(null);
      setMydoc(null);

      e.target.reset();
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">

      <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          User Testing
        </h1>

        <form onSubmit={uploadUser}>

          {/* Image Upload */}

           <label className="block font-semibold mb-2">
            Enter the name
          </label>
          <input type="text" placeholder="Enter your name" className="w-full border p-3 rounded-lg mb-5" required />
          <label className="block font-semibold mb-2">
            Upload Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setMyfile(e.target.files[0])}
            className="w-full border p-3 rounded-lg mb-5"
            required
          />

          {/* Document Upload */}

          <label className="block font-semibold mb-2">
            Upload Document
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setMydoc(e.target.files[0])}
            className="w-full border p-3 rounded-lg mb-5"
            required
          />

          {/* Submit Button */}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 font-semibold"
          >
            Upload User
          </button>

        </form>

      </div>
    </div>
  );
}