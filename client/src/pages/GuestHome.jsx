import React from "react";
import { Link } from "react-router-dom";
import {
  FiUsers,
  FiAward,
  FiGlobe,
  FiTrendingUp,
  FiShield,
} from "react-icons/fi";

const GuestHome = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 rounded-2xl mb-12">
        <div className="text-center max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Swap Skills, Not Money</h1>
          <p className="text-xl mb-8 opacity-90">
            Learn something new. Teach what you know. Build meaningful
            connections with people worldwide.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/user/login"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              User Login
            </Link>
            <Link
              to="/user/register"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Sign Up Free
            </Link>
          </div>
          <div className="mt-4">
            <Link
              to="/admin/login"
              className="text-sm opacity-75 hover:opacity-100"
            >
              Admin Login →
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-blue-600 text-4xl mb-4 flex justify-center">
            <FiUsers />
          </div>
          <h3 className="text-xl font-bold mb-2">Connect with Learners</h3>
          <p className="text-gray-600">
            Find people who want to learn your skills and teach you theirs
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-blue-600 text-4xl mb-4 flex justify-center">
            <FiAward />
          </div>
          <h3 className="text-xl font-bold mb-2">Build Your Reputation</h3>
          <p className="text-gray-600">
            Earn trust through successful swaps and positive reviews
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-blue-600 text-4xl mb-4 flex justify-center">
            <FiGlobe />
          </div>
          <h3 className="text-xl font-bold mb-2">Global Community</h3>
          <p className="text-gray-600">
            Connect with people from around the world, online or in-person
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gray-100 rounded-2xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">
          How SkillSwap Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="font-bold mb-2">Create Account</h3>
            <p className="text-gray-600">Sign up for free as a regular user</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="font-bold mb-2">Post or Browse Skills</h3>
            <p className="text-gray-600">
              Offer your skills or find skills to learn
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="font-bold mb-2">Start Swapping</h3>
            <p className="text-gray-600">
              Connect, agree on terms, and exchange skills
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-blue-600 text-white rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
        <p className="text-lg mb-6 opacity-90">
          Thousands of skills exchanged every day
        </p>
        <Link
          to="/user/register"
          className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
        >
          Create Free Account
        </Link>
      </div>
    </div>
  );
};

export default GuestHome;
