import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { registerVolunteer, getVolunteers } from '../utils/api';
import Toast from '../components/Toast';
import YouthLearning from '../components/svgs/YouthLearning';

const Youth = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    city: '',
    interestArea: '',
    message: '',
  });
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const response = await getVolunteers();
      if (response.success) {
        setVolunteers(response.data);
      }
    } catch (error) {
      console.error('Error fetching volunteers:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.email || !formData.city || !formData.interestArea) {
      setToast({ message: 'Please fill all required fields', type: 'error' });
      return;
    }

    setLoading(true);
    try {
      const response = await registerVolunteer({
        ...formData,
        age: parseInt(formData.age),
      });
      if (response.success) {
        setToast({ message: 'Volunteer registration successful!', type: 'success' });
        setFormData({
          name: '',
          age: '',
          email: '',
          city: '',
          interestArea: '',
          message: '',
        });
        fetchVolunteers();
      }
    } catch (error) {
      setToast({ message: 'Failed to register. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const skillCards = [
    { icon: '💻', title: 'Coding & Technology', desc: 'Build technical skills' },
    { icon: '🎨', title: 'Design & Creative Arts', desc: 'Express your creativity' },
    { icon: '📢', title: 'Communication & Public Speaking', desc: 'Develop confidence' },
    { icon: '🚀', title: 'Entrepreneurship', desc: 'Start your journey' },
    { icon: '🤝', title: 'Social Work & Community Service', desc: 'Make a difference' },
    { icon: '📚', title: 'Education & Teaching', desc: 'Share knowledge' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#CAF0F8' }}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Hero Banner */}
      <section className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: SVG Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <YouthLearning className="w-full h-auto max-w-lg mx-auto" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: '#0077B6', color: 'white' }}
            >
              <span className="text-sm font-semibold">🌟 Youth Empowerment</span>
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: '#023E8A' }}>
              Empower Your
              <br />
              <span style={{ color: '#0077B6' }}>Future</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Empowering the next generation with skills, opportunities, and support to create positive change 
              in communities across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mental Health Support */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-xl border-2 mb-12"
          style={{ borderColor: '#00B4D8' }}
        >
          <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: '#0096C7' }}>
            💚 Mental Health Support
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Official Government of India mental health support helplines. Your mental health matters.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { num: '1800-599-0019', name: 'KIRAN Mental Health Helpline', desc: '24x7 toll-free mental health rehabilitation support' },
              { num: '14416 / 1800-891-4416', name: 'Tele-MANAS', desc: '24x7 mental health helpline by Government of India' },
            ].map((helpline, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-xl text-center"
                style={{ backgroundColor: '#CAF0F8' }}
              >
                <div className="text-3xl font-bold mb-3" style={{ color: '#0077B6' }}>
                  {helpline.num}
                </div>
                <div className="font-bold text-gray-800 mb-2">{helpline.name}</div>
                <div className="text-sm text-gray-600">{helpline.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skill Development Cards */}
      <section className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12"
          style={{ color: '#023E8A' }}
        >
          Skill Development Opportunities
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCards.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="text-5xl mb-4">{skill.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#0077B6' }}>
                {skill.title}
              </h3>
              <p className="text-gray-600 text-sm">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Volunteer Form Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Why Volunteer */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#0096C7' }}>
              Why Volunteer?
            </h2>
            <ul className="space-y-4">
              {[
                { icon: '🌟', text: 'Make a real difference in your community' },
                { icon: '📚', text: 'Develop valuable skills and experience' },
                { icon: '🤝', text: 'Connect with like-minded individuals' },
                { icon: '💼', text: 'Build your resume and career prospects' },
                { icon: '❤️', text: 'Experience the joy of giving back' },
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start"
                >
                  <span className="text-2xl mr-4">{item.icon}</span>
                  <span className="text-gray-700 text-lg">{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Volunteer Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#0096C7' }}>
              Become a Volunteer
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#023E8A' }}>
                  Full Name <span style={{ color: '#0077B6' }}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#CAF0F8' }}
                  onFocus={(e) => { e.target.style.borderColor = '#0077B6'; e.target.style.boxShadow = '0 0 0 3px rgba(0, 119, 182, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#CAF0F8'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Your full name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#023E8A' }}>
                    Age <span style={{ color: '#0077B6' }}>*</span>
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    min="13"
                    className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                    style={{ borderColor: '#CAF0F8', focusRingColor: '#0077B6' }}
                    placeholder="Age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#023E8A' }}>
                    City <span style={{ color: '#0077B6' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                    style={{ borderColor: '#CAF0F8', focusRingColor: '#0077B6' }}
                    placeholder="City"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#023E8A' }}>
                  Email <span style={{ color: '#0077B6' }}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#CAF0F8' }}
                  onFocus={(e) => { e.target.style.borderColor = '#0077B6'; e.target.style.boxShadow = '0 0 0 3px rgba(0, 119, 182, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#CAF0F8'; e.target.style.boxShadow = 'none'; }}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#023E8A' }}>
                  Area of Interest <span style={{ color: '#0077B6' }}>*</span>
                </label>
                <select
                  name="interestArea"
                  value={formData.interestArea}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#CAF0F8' }}
                  onFocus={(e) => { e.target.style.borderColor = '#0077B6'; e.target.style.boxShadow = '0 0 0 3px rgba(0, 119, 182, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#CAF0F8'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="">Select area of interest</option>
                  <option value="Women Safety">Women Safety</option>
                  <option value="Child Labour Prevention">Child Labour Prevention</option>
                  <option value="Education">Education</option>
                  <option value="General Volunteering">General Volunteering</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#023E8A' }}>
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#CAF0F8' }}
                  onFocus={(e) => { e.target.style.borderColor = '#0077B6'; e.target.style.boxShadow = '0 0 0 3px rgba(0, 119, 182, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#CAF0F8'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Tell us why you want to volunteer..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-lg font-bold text-white text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#0077B6' }}
              >
                {loading ? 'Registering...' : 'Register as Volunteer'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Active Volunteers */}
      <section className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-8 text-center"
          style={{ color: '#023E8A' }}
        >
          Active Volunteers
        </motion.h2>
        {volunteers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {volunteers.map((volunteer, i) => (
              <motion.div
                key={volunteer._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold" style={{ color: '#0077B6' }}>
                    {volunteer.name}
                  </h3>
                  <span className="text-sm text-gray-500">Age: {volunteer.age}</span>
                </div>
                <p className="text-gray-600 mb-3">📍 {volunteer.city}</p>
                <span
                  className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-3"
                  style={{ backgroundColor: '#CAF0F8', color: '#0077B6' }}
                >
                  {volunteer.interestArea}
                </span>
                <p className="text-sm text-gray-500">
                  Joined: {new Date(volunteer.createdAt).toLocaleDateString()}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-lg">
            <p className="text-gray-500 text-lg">No volunteers registered yet. Be the first to join!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Youth;
