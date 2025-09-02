import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ShareExperience = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    role: "",
    difficulty: "Medium",
    tags: "",
    summary: "",
    content: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Get stored experiences
    const storedExperiences = JSON.parse(localStorage.getItem("experiences") || "[]");

    // New experience object
    const newExperience = {
      id: Date.now().toString(),
      ...formData,
      tags: formData.tags.split(",").map(tag => tag.trim()),
      author: "Anonymous", // placeholder
      authorRole: formData.role,
      date: new Date().toISOString(),
      likes: 0,
      views: 0,
    };

    // Save to localStorage (prepend new)
    localStorage.setItem("experiences", JSON.stringify([newExperience, ...storedExperiences]));

    alert("Your experience has been submitted successfully!");
    navigate("/experience-library"); 
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Share Your Experience
        </h1>
        <p className="text-gray-600 mb-8">
          Help others by sharing your real interview experience. Fill in the
          details below and submit your story.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-6 space-y-6"
        >
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Experience Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="e.g., Software Engineer Interview at Google"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Company
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="e.g., Google"
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Role
            </label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="e.g., Software Engineer"
            />
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Difficulty
            </label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Tags (comma separated)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="e.g., Algorithms, System Design, Coding"
            />
          </div>

          {/* Summary */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Short Summary
            </label>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              required
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="Write a short summary of your experience..."
            />
          </div>

          {/* Full Experience */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Full Experience
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              rows={6}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="Write your full interview experience in detail..."
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors duration-200"
            >
              Submit Experience
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ShareExperience;
