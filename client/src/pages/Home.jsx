import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Swap Skills, Not Money
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Learn something new. Teach what you know. Build your community.
          </p>
          <Link
            to="/register"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Get Started Free
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-2">Teach Your Skills</h3>
            <p className="text-gray-600">
              Share your expertise in programming, design, languages, and more.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">Learn New Things</h3>
            <p className="text-gray-600">
              Find people to teach you skills you've always wanted to learn.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-bold mb-2">Build Connections</h3>
            <p className="text-gray-600">
              Meet amazing people and grow your network while learning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
