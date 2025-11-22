import { useState } from 'react';
import { motion } from 'framer-motion';
import { submitChildReport } from '../utils/api';
import Toast from '../components/Toast';
import ChildProtection from '../components/svgs/ChildProtection';

const ChildLabour = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.location || !formData.description) {
      setToast({ message: 'Please fill all required fields', type: 'error' });
      return;
    }

    setLoading(true);
    try {
      const response = await submitChildReport(formData);
      if (response.success) {
        setToast({ message: 'Report submitted successfully!', type: 'success' });
        setFormData({
          name: '',
          email: '',
          location: '',
          description: '',
        });
      }
    } catch (error) {
      setToast({ message: 'Failed to submit report. Please try again.', type: 'error' });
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

  const warningSigns = [
    { icon: '⚠️', text: 'Children working in hazardous conditions (factories, mines, construction sites)' },
    { icon: '⚠️', text: 'Children working during school hours or for long hours' },
    { icon: '⚠️', text: 'Children working in domestic help, restaurants, or shops' },
    { icon: '⚠️', text: 'Children being exploited or abused in any form' },
    { icon: '⚠️', text: 'Children working in bonded labour or trafficking situations' },
  ];

  const childRights = [
    { icon: '✓', text: 'Free and compulsory education up to the age of 14' },
    { icon: '✓', text: 'Protection from economic exploitation' },
    { icon: '✓', text: 'Protection from hazardous work' },
    { icon: '✓', text: 'A safe and healthy environment' },
    { icon: '✓', text: 'Play, rest, and leisure time' },
  ];

  const ngos = [
    {
      name: 'Childline India Foundation',
      desc: 'CHILDLINE 1098 is India\'s first 24-hour, free, emergency phone service for children in need of aid and assistance.',
      contact: 'Helpline: 1098',
    },
    {
      name: 'Bachpan Bachao Andolan (BBA)',
      desc: 'Save Childhood Movement - A movement to protect, develop, and ensure the rights of children.',
      contact: 'Website: bachpanbachaoandolan.org',
    },
    {
      name: 'Child Rights and You (CRY)',
      desc: 'One of India\'s leading NGOs working to ensure children\'s rights are protected and fulfilled.',
      contact: 'Website: cry.org',
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFE8D6' }}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Warning Banner */}
      <section className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 shadow-xl border-4 text-center"
          style={{ borderColor: '#FF7F11' }}
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{ color: '#E76F51' }}
          >
            STOP CHILD LABOUR
          </motion.h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Protecting children's rights and ensuring every child has access to education and a safe childhood.
          </p>
        </motion.div>
      </section>

      {/* Hero Section with Helpline */}
      <section className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: '#FF7F11', color: 'white' }}
            >
              <span className="text-sm font-semibold">👶 Child Protection</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#E76F51' }}>
              Every Child Deserves
              <br />
              <span style={{ color: '#FF7F11' }}>A Safe Childhood</span>
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Child labour deprives children of their childhood, potential, and dignity. 
              Together, we can protect their rights and ensure their future.
            </p>

            {/* CHILDLINE Helpline */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-xl border-2"
              style={{ borderColor: '#FF9F1C' }}
            >
              <div className="text-center">
                <div className="text-5xl font-bold mb-3" style={{ color: '#FF7F11' }}>
                  1098
                </div>
                <div className="text-2xl font-bold mb-2" style={{ color: '#E76F51' }}>
                  CHILDLINE
                </div>
                <div className="text-gray-700 mb-4 font-semibold">
                  24x7 toll-free helpline for children in distress
                </div>
                <p className="text-sm text-gray-600">
                  India's first 24-hour, free, emergency phone service for children in need of aid and assistance.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: SVG Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:block"
          >
            <ChildProtection className="w-full h-auto max-w-lg mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* What is Child Labour */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg mb-12"
        >
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#E76F51' }}>
            What is Child Labour?
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed text-lg">
            Child labour refers to work that deprives children of their childhood, their potential, and their dignity. 
            It is work that is mentally, physically, socially, or morally dangerous and harmful to children.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg">
            In India, the Child Labour (Prohibition and Regulation) Act prohibits the employment of children below 
            the age of 14 years in hazardous occupations and processes.
          </p>
        </motion.div>
      </section>

      {/* Signs of Child Labour Grid */}
      <section className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12"
          style={{ color: '#E76F51' }}
        >
          Signs of Child Labour
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {warningSigns.map((sign, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <div className="text-4xl mb-3">{sign.icon}</div>
              <p className="text-gray-700">{sign.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Know Your Rights & Report Form */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Know Your Rights */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#FF7F11' }}>
              Know Your Rights
            </h2>
            <p className="text-gray-700 mb-4 font-semibold text-lg">Every child has the right to:</p>
            <ul className="space-y-3">
              {childRights.map((right, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start"
                >
                  <span className="mr-3 text-2xl font-bold" style={{ color: '#FF9F1C' }}>
                    {right.icon}
                  </span>
                  <span className="text-gray-700 text-lg">{right.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Report Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#FF7F11' }}>
              Report Child Labour
            </h2>
            <p className="text-gray-600 mb-6">
              If you suspect a case of child labour, please report it immediately. Your report can help save a child's future.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#E76F51' }}>
                  Name (Optional)
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FFE8D6' }}
                  onFocus={(e) => { e.target.style.borderColor = '#FF7F11'; e.target.style.boxShadow = '0 0 0 3px rgba(255, 127, 17, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FFE8D6'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#E76F51' }}>
                  Email (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FFE8D6' }}
                  onFocus={(e) => { e.target.style.borderColor = '#FF7F11'; e.target.style.boxShadow = '0 0 0 3px rgba(255, 127, 17, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FFE8D6'; e.target.style.boxShadow = 'none'; }}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#E76F51' }}>
                  Location <span style={{ color: '#FF7F11' }}>*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FFE8D6' }}
                  onFocus={(e) => { e.target.style.borderColor = '#FF7F11'; e.target.style.boxShadow = '0 0 0 3px rgba(255, 127, 17, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FFE8D6'; e.target.style.boxShadow = 'none'; }}
                  placeholder="City, Area, Address"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#E76F51' }}>
                  Suspected Case Description <span style={{ color: '#FF7F11' }}>*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FFE8D6' }}
                  onFocus={(e) => { e.target.style.borderColor = '#FF7F11'; e.target.style.boxShadow = '0 0 0 3px rgba(255, 127, 17, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FFE8D6'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Describe the suspected child labour case in detail..."
                />
              </div>

              <div
                className="rounded-lg p-4 text-sm"
                style={{ backgroundColor: '#FFE8D6', color: '#E76F51' }}
              >
                <strong>Important:</strong> In case of immediate danger, please call CHILDLINE 1098 or your local police immediately.
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-lg font-bold text-white text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#FF7F11' }}
              >
                {loading ? 'Submitting...' : 'Submit Report'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Partner Organizations */}
      <section className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12"
          style={{ color: '#E76F51' }}
        >
          Partner Organizations
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ngos.map((ngo, i) => (
            <motion.div
              key={ngo.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-3" style={{ color: '#FF7F11' }}>
                {ngo.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{ngo.desc}</p>
              <p className="font-semibold" style={{ color: '#0096C7' }}>
                {ngo.contact}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ChildLabour;
