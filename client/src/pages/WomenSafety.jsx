import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { submitReport, getReports } from '../utils/api';
import Toast from '../components/Toast';
import WomanShield from '../components/svgs/WomanShield';

const WomenSafety = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    issueType: '',
    description: '',
  });
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await getReports(10);
      if (response.success) {
        setReports(response.data);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.location || !formData.issueType || !formData.description) {
      setToast({ message: 'Please fill all required fields', type: 'error' });
      return;
    }

    setLoading(true);
    try {
      const response = await submitReport(formData);
      if (response.success) {
        setToast({ message: 'Report submitted successfully!', type: 'success' });
        setFormData({
          name: '',
          email: '',
          location: '',
          issueType: '',
          description: '',
        });
        fetchReports();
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

  const safetyTips = [
    {
      icon: '🛣️',
      title: 'Travel Safety',
      tips: [
        'Share your location with trusted contacts',
        'Use well-lit and populated routes',
        'Keep emergency contacts on speed dial',
        'Trust your instincts and avoid isolated areas',
      ],
    },
    {
      icon: '💻',
      title: 'Online Safety',
      tips: [
        'Keep personal information private on social media',
        'Block and report harassers immediately',
        'Use strong, unique passwords',
        'Be cautious when meeting online contacts',
      ],
    },
    {
      icon: '🏠',
      title: 'At Home',
      tips: [
        'Ensure doors and windows are secure',
        'Know your neighbors and build a support network',
        'Keep emergency numbers easily accessible',
        'Install security systems if possible',
      ],
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FDE4F2' }}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Hero Section */}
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
              style={{ backgroundColor: '#F72585', color: 'white' }}
            >
              <span className="text-sm font-semibold">🛡️ Women Safety Initiative</span>
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: '#3A0CA3' }}>
              Your Safety
              <br />
              <span style={{ color: '#F72585' }}>Matters</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Ensuring safe spaces and providing comprehensive support for women across India. 
              We're here to help you stay safe and empowered.
            </p>
            
            {/* Emergency Helpline Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-xl border-2"
              style={{ borderColor: '#F72585' }}
            >
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#B5179E' }}>
                🚨 Emergency Helplines
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { num: '1091', label: 'Women Helpline (Police)' },
                  { num: '181', label: 'Domestic Abuse Helpline' },
                  { num: '112', label: 'National Emergency' },
                ].map((helpline, i) => (
                  <motion.div
                    key={helpline.num}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center p-4 rounded-xl"
                    style={{ backgroundColor: '#FDE4F2' }}
                  >
                    <div className="text-3xl font-bold mb-2" style={{ color: '#F72585' }}>
                      {helpline.num}
                    </div>
                    <div className="text-sm font-medium text-gray-700">{helpline.label}</div>
                  </motion.div>
                ))}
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
            <WomanShield className="w-full h-auto max-w-lg mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* Safety Tips Grid */}
      <section className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12"
          style={{ color: '#3A0CA3' }}
        >
          Safety Tips & Guidelines
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {safetyTips.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="text-5xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#7209B7' }}>
                {tip.title}
              </h3>
              <ul className="space-y-2">
                {tip.tips.map((item, idx) => (
                  <li key={idx} className="flex items-start text-gray-700">
                    <span className="mr-2" style={{ color: '#F72585' }}>✓</span>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Report Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Support & Legal Help */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#B5179E' }}>
              Support & Legal Help
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              If you or someone you know is facing harassment or violence, remember:
            </p>
            <ul className="space-y-3">
              {[
                'You are not alone - help is available',
                'Document incidents with dates, times, and details',
                'Contact local police or women\'s helplines',
                'Seek support from trusted friends, family, or counselors',
                'Legal aid is available through various NGOs and government programs',
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-3 text-xl" style={{ color: '#F72585' }}>•</span>
                  <span className="text-gray-700">{item}</span>
                </li>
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
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#B5179E' }}>
              Report Harassment / Unsafe Area
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3A0CA3' }}>
                  Name (Optional)
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FDE4F2' }}
                  onFocus={(e) => { e.target.style.borderColor = '#F72585'; e.target.style.boxShadow = '0 0 0 3px rgba(247, 37, 133, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FDE4F2'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3A0CA3' }}>
                  Email (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FDE4F2' }}
                  onFocus={(e) => { e.target.style.borderColor = '#F72585'; e.target.style.boxShadow = '0 0 0 3px rgba(247, 37, 133, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FDE4F2'; e.target.style.boxShadow = 'none'; }}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3A0CA3' }}>
                  Location <span style={{ color: '#F72585' }}>*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FDE4F2' }}
                  onFocus={(e) => { e.target.style.borderColor = '#F72585'; e.target.style.boxShadow = '0 0 0 3px rgba(247, 37, 133, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FDE4F2'; e.target.style.boxShadow = 'none'; }}
                  placeholder="City, Area, Landmark"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3A0CA3' }}>
                  Issue Type <span style={{ color: '#F72585' }}>*</span>
                </label>
                <select
                  name="issueType"
                  value={formData.issueType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FDE4F2' }}
                  onFocus={(e) => { e.target.style.borderColor = '#F72585'; e.target.style.boxShadow = '0 0 0 3px rgba(247, 37, 133, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FDE4F2'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="">Select issue type</option>
                  <option value="Harassment">Harassment</option>
                  <option value="Unsafe Area">Unsafe Area</option>
                  <option value="Domestic Violence">Domestic Violence</option>
                  <option value="Online Harassment">Online Harassment</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3A0CA3' }}>
                  Description <span style={{ color: '#F72585' }}>*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:outline-none transition-all"
                  style={{ borderColor: '#FDE4F2' }}
                  onFocus={(e) => { e.target.style.borderColor = '#F72585'; e.target.style.boxShadow = '0 0 0 3px rgba(247, 37, 133, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#FDE4F2'; e.target.style.boxShadow = 'none'; }}
                  placeholder="Describe the incident or unsafe area..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-lg font-bold text-white text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#F72585' }}
              >
                {loading ? 'Submitting...' : 'Submit Report'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Recent Reports */}
      <section className="container mx-auto px-4 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-8 text-center"
          style={{ color: '#3A0CA3' }}
        >
          Recent Reports
        </motion.h2>
        {reports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report, i) => (
              <motion.div
                key={report._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="px-4 py-1 rounded-full text-sm font-semibold"
                    style={{ backgroundColor: '#FDE4F2', color: '#F72585' }}
                  >
                    {report.issueType}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="font-bold text-gray-800 mb-2">📍 {report.location}</p>
                <p className="text-gray-600 text-sm line-clamp-2">{report.description}</p>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-lg">
            <p className="text-gray-500 text-lg">No reports yet. Be the first to report an incident.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default WomenSafety;
