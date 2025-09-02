import { useState, useEffect } from 'react';
import { Search, Filter, Eye, Heart, Calendar, Building, Users, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Experience } from '../types';

const ExperienceLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [experiences, setExperiences] = useState<Experience[]>([]);

  // Default mock data
  const mockExperiences: Experience[] = [
    {
      id: '1',
      title: 'Software Engineer Interview at Google',
      company: 'Google',
      role: 'Software Engineer',
      author: 'Sarah Chen',
      authorRole: 'Software Engineer',
      date: '2024-01-15',
      difficulty: 'Hard',
      tags: ['Algorithms', 'System Design', 'Coding'],
      summary: 'Comprehensive 5-round interview process covering algorithms, system design, and behavioral questions.',
      content: 'The Google interview process was intense but well-structured...',
      likes: 234,
      views: 1205
    },
    {
      id: '2',
      title: 'Product Manager Role at Meta',
      company: 'Meta',
      role: 'Product Manager',
      author: 'Michael Rodriguez',
      authorRole: 'Product Manager',
      date: '2024-01-12',
      difficulty: 'Medium',
      tags: ['Product Strategy', 'Analytics', 'Leadership'],
      summary: 'Product sense, analytics, and leadership questions with real case studies from Meta products.',
      content: 'The Meta PM interview focused heavily on product thinking...',
      likes: 189,
      views: 892
    },
    // ... (rest of your mockExperiences)
  ];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("experiences") || "[]");

    // Merge stored + mock data (avoid duplicates by id)
    const merged = [...stored, ...mockExperiences.filter(
      mock => !stored.some((s: Experience) => s.id === mock.id)
    )];

    setExperiences(merged);
  }, []);

  const filteredExperiences = experiences.filter(exp => {
    const matchesSearch = exp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exp.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = selectedFilter === 'all' || exp.company === selectedFilter;
    const matchesDifficulty = selectedDifficulty === 'all' || exp.difficulty === selectedDifficulty;
    return matchesSearch && matchesFilter && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCompanyLogo = (company: string) => {
    const colors = {
      Google: 'from-blue-500 to-green-500',
      Meta: 'from-blue-600 to-purple-600',
      Amazon: 'from-orange-400 to-yellow-400',
      Apple: 'from-gray-500 to-gray-700',
      Netflix: 'from-red-600 to-red-700',
      Spotify: 'from-green-500 to-green-600',
      Microsoft: 'from-blue-500 to-blue-600'
    };
    return colors[company as keyof typeof colors] || 'from-gray-400 to-gray-600';
  };

  const handleClearAll = () => {
    localStorage.removeItem("experiences");
    setExperiences(mockExperiences);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience Library
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Learn from thousands of real interview experiences shared by professionals from top companies worldwide.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/experience/new"
              className="inline-flex items-center bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors duration-200"
            >
              Share Your Experience
            </Link>
            <button
              onClick={handleClearAll}
              className="inline-flex items-center bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"
            >
              Clear All Experiences
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search experiences, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
              />
            </div>

            {/* Company Filter */}
            <div className="relative">
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
              >
                <option value="all">All</option>
                <option value="Google">Google</option>
                <option value="Meta">Meta</option>
                <option value="Amazon">Amazon</option>
                <option value="Apple">Apple</option>
                <option value="Netflix">Netflix</option>
                <option value="Spotify">Spotify</option>
                <option value="Microsoft">Microsoft</option>
              </select>
              <Filter className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            {/* Difficulty Filter */}
            <div className="relative">
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
              >
                <option value="all">All</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <motion.div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">{experiences.length}</div>
            <div className="text-gray-600">Total Experiences</div>
          </motion.div>
          <motion.div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">50+</div>
            <div className="text-gray-600">Companies</div>
          </motion.div>
          <motion.div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">25+</div>
            <div className="text-gray-600">Job Roles</div>
          </motion.div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredExperiences.length} of {experiences.length} experiences
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {filteredExperiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-12 h-12 bg-gradient-to-r ${getCompanyLogo(experience.company)} rounded-lg flex items-center justify-center`}>
                        <Building className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{experience.title}</h3>
                        <p className="text-gray-600">{experience.company} • {experience.role}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">{experience.summary}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {experience.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(experience.difficulty)}`}>
                      {experience.difficulty}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{experience.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(experience.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{experience.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{experience.likes}</span>
                    </div>
                  </div>

                  <Link
                    to={`/experience/${experience.id}`}
                    className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 font-medium transition-colors duration-200"
                  >
                    <span>Read Full Experience</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ExperienceLibrary;
