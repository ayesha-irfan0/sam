import React from "react";

const Contact: React.FC = () => (
  <main className="max-w-4xl mx-auto px-6 py-20 text-center">
    <h1 className="text-5xl font-bold text-green-700 mb-8">Contact Us</h1>
    <p className="text-gray-700 mb-10">
      Have a story to share or want to collaborate? Get in touch with us.
    </p>

    <form className="bg-white p-6 rounded-xl shadow-md space-y-4 text-left">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <textarea
        placeholder="Your Message"
        rows={4}
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      ></textarea>
      <button
        type="submit"
        className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
      >
        Send
      </button>
    </form>
  </main>
);

export default Contact;
