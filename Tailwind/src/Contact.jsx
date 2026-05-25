import React, { useState } from "react";
import { Link } from "react-router-dom";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 text-slate-900">

      {/* HERO SECTION */}
      <section
        className="h-[60vh] flex items-center justify-center text-center text-white bg-cover bg-center relative"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.7), rgba(15,23,42,0.7)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        }}
      >
        <div>
          <h1 className="text-5xl font-bold mb-4 tracking-wide">
            Contact Us
          </h1>
          <p className="text-lg text-slate-200">
            Let’s plan your next unforgettable adventure.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 px-6 md:px-16 grid md:grid-cols-2 gap-12">

        {/* FORM */}
        <div className="bg-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-6">
            Send Us a Message
          </h2>

          {submitted ? (
            <p className="text-green-600 font-semibold">
              Thank you! We’ll get back to you soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                required
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* CONTACT INFO */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold mb-4">
            Contact Information
          </h2>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="font-semibold">Location</h3>
            <p className="text-slate-600 mt-2">
              Manali, Himachal Pradesh, India
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="font-semibold">Email</h3>
            <p className="text-slate-600 mt-2">
              support@exploreworld.com
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="font-semibold">Phone</h3>
            <p className="text-slate-600 mt-2">
              +91 98765 43210
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="font-semibold">Working Hours</h3>
            <p className="text-slate-600 mt-2">
              Mon – Sat | 9:00 AM – 8:00 PM
            </p>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="px-6 md:px-16 pb-20">
        <h2 className="text-3xl font-semibold text-center mb-8">
          Visit Our Office
        </h2>

        <iframe
          title="office-location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3444.037701192151!2d77.173425!3d31.104814"
          className="w-full h-[400px] rounded-3xl shadow-lg"
          loading="lazy"
        ></iframe>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white text-center py-16">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Explore the World?
        </h2>

        <Link
          to="/tours"
          className="bg-blue-500 hover:bg-blue-600 transition px-8 py-3 rounded-xl font-semibold"
        >
          Explore Tours
        </Link>
      </section>
    </div>
  );
};

export default ContactPage;