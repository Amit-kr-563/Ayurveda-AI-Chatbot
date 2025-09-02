import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLinkedin, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import icon from "./icon.webp";

function About() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("User");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.username) {
      setUsername(storedUser.username);
    }
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#e9f5db] to-[#c7f9cc] text-gray-800 font-sans ">
      <header className="flex flex-row justify-between items-center px-3 sm:px-8 py-3 sm:py-4 bg-[#1B4332] text-white mb-8 sm:mb-10">
        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <img
            src={icon}
            className="h-8 w-8 sm:h-12 sm:w-10 object-contain"
            alt="icon"
          />
          <h1 className="text-lg sm:text-2xl font-bold tracking-wide text-white">
            AyurvedaAI
          </h1>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 sm:gap-4">
          <button
            onClick={() => navigate("/")}
            className="bg-[#52B788] hover:bg-[#40916C] text-white px-2 py-1 sm:px-4 sm:py-2 rounded-md font-semibold text-xs sm:text-base transition duration-300"
          >
            Home
          </button>
          <button
            onClick={() => navigate("/chat")}
            className="bg-[#52B788] hover:bg-[#40916C] text-white px-2 py-1 sm:px-4 sm:py-2 rounded-md font-semibold text-xs sm:text-base transition duration-300"
          >
            Chat Now
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <header className="mb-12 text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <img
              src={icon}
              className="h-14 w-10 sm:h-24 sm:w-12 object-contain"
              alt="icon"
            />
            <h1 className="text-3xl sm:text-5xl font-bold text-green-800">
              About Ayurveda AI
            </h1>
            <img
              src={icon}
              className="h-14 w-10 sm:h-24 sm:w-12 object-contain"
              alt="icon"
            />
          </div>
          <p className="mt-4 text-base sm:text-lg text-gray-700">
            Bridging Ancient Wisdom with Modern Intelligence
          </p>
        </header>

        {/* Sections */}
        <section className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-green-700 mb-2">
            Who We Are
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            Ayurveda AI is a digital wellness platform designed to provide
            personalized Ayurvedic consultations using cutting-edge artificial
            intelligence. Our platform integrates thousands of years of
            Ayurvedic principles with the power of AI to offer customized
            remedies, diet plans, dosha analysis, and holistic lifestyle
            suggestions.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-green-700 mb-2">
            Our Mission
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            To make ancient Ayurvedic wisdom accessible and affordable to
            everyone through intelligent, accurate, and personalized AI-driven
            recommendations.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-green-700 mb-2">
            Our Vision
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            To become the world's leading platform for AI-powered holistic
            health rooted in Ayurvedic tradition.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-green-700 mb-2">
            What We Offer
          </h2>
          <ul className="list-disc ml-6 text-gray-700 leading-relaxed">
            <li>Personalized Ayurvedic consultation</li>
            <li>Dosha (body constitution) analysis</li>
            <li>Natural remedies for common ailments</li>
            <li>Diet and lifestyle guidance based on your dosha</li>
            <li>24/7 AI-powered health assistant</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-green-700 mb-2">
            About Me
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            Our team consists of certified Ayurvedic practitioners, AI
            engineers, and passionate wellness advocates committed to combining
            health science and technology for your well-being.
          </p>
          <div className="flex justify-center items-center flex-wrap gap-10 pt-5">
            <div className="text-center">
              <img
                className="h-28 w-28 sm:h-40 sm:w-40 rounded-full object-cover mx-auto"
                src="/assets/amit.png"
                alt="Amit"
              />
              <p className="font-bold text-black mt-2">Amit Kumar</p>
              <p className="text-black">(Buxar)</p>
              <p className="text-gray-600 text-xs sm:text-sm mt-1">
                B.Tech CSE | Full Stack Developer
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#011627] text-gray-400 mt-10 px-6 sm:px-8 py-8 sm:py-10 text-sm sm:text-base">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-0">
          {/* Contact Section */}
          <div className="text-left text-white space-y-2 w-full md:w-auto">
            <div className="flex items-center gap-3">
              <img className="h-10 w-10" src={icon} alt="logo" />
              <h1 className="text-lg font-semibold tracking-wide">
                Contact Us
              </h1>
            </div>
            <p className="text-sm sm:text-base">📞 9523599608</p>
            <p className="text-sm sm:text-base">
              📧 kumaramitbxr2004@gmail.com
            </p>
          </div>

          <div className="text-center text-white w-full md:w-auto">
            <h4 className="text-lg font-semibold mb-3">Legal</h4>
            <ul className="space-y-1">
              <li className="hover:text-gray-300 cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-gray-300 cursor-pointer">
                Privacy Policy
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-center w-full md:w-auto">
            <h4 className="text-lg font-semibold mb-3">Follow Us on</h4>
            <div className="flex gap-5 text-2xl">
              <a
                href="https://www.linkedin.com/in/amit-kumar-ab24602a4/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://www.instagram.com/amit_kr_563/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-pink-400 transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/amit.mauray.90"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-500 transition-colors"
              >
                <FaFacebook />
              </a>
              <a
                href="https://x.com/Amit34394836"
                target="_blank"
                rel="noreferrer"
                className="hover:text-sky-400 transition-colors"
              >
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center mt-10 border-t border-gray-700 pt-4 text-sm text-white">
          © 2025 Ayurveda.AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default About;
