import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getReports, getVolunteers, getChildReports } from '../utils/api';
import InteractiveIcon from '../components/InteractiveIcon';
import DecorativeSVG from '../components/DecorativeSVG';
import ProgressRing from '../components/ProgressRing';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('reports');
  const [reports, setReports] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [childReports, setChildReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'reports') {
        const response = await getReports(100);
        if (response.success) {
          setReports(response.data);
        }
      } else if (activeTab === 'volunteers') {
        const response = await getVolunteers();
        if (response.success) {
          setVolunteers(response.data);
        }
      } else if (activeTab === 'child-reports') {
        const response = await getChildReports();
        if (response.success) {
          setChildReports(response.data);
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredReports = reports.filter(
    (report) =>
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.issueType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredVolunteers = volunteers.filter(
    (volunteer) =>
      volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      volunteer.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      volunteer.interestArea.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredChildReports = childReports.filter(
    (report) =>
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tabs = [
    { id: 'reports', label: 'Women Safety Reports', count: reports.length },
    { id: 'volunteers', label: 'Volunteers', count: volunteers.length },
    { id: 'child-reports', label: 'Child Labour Reports', count: childReports.length },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Decorative SVG */}
      <div className="absolute top-0 right-0 w-40 h-40 opacity-10 hidden md:block">
        <DecorativeSVG type="grid" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 relative z-10"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <InteractiveIcon icon="shield" color="blue" size={64} />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
        </div>
        <p className="text-gray-700 text-center">View and manage all reports, volunteers, and submissions</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="card flex items-center justify-between"
        >
          <div>
            <div className="text-3xl font-bold text-blue-600">{reports.length}</div>
            <div className="text-gray-600">Women Safety Reports</div>
          </div>
          <ProgressRing percentage={Math.min((reports.length / 50) * 100, 100)} color="#3b82f6" size={80} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="card flex items-center justify-between"
        >
          <div>
            <div className="text-3xl font-bold text-green-600">{volunteers.length}</div>
            <div className="text-gray-600">Active Volunteers</div>
          </div>
          <ProgressRing percentage={Math.min((volunteers.length / 100) * 100, 100)} color="#10b981" size={80} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="card flex items-center justify-between"
        >
          <div>
            <div className="text-3xl font-bold text-purple-600">{childReports.length}</div>
            <div className="text-gray-600">Child Labour Reports</div>
          </div>
          <ProgressRing percentage={Math.min((childReports.length / 30) * 100, 100)} color="#8b5cf6" size={80} />
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 mb-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSearchTerm('');
            }}
            className={`px-6 py-3 font-semibold transition-all duration-300 border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-blue-600'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder={`Search ${activeTab}...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading data...</p>
        </div>
      ) : (
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card"
        >
          {/* Women Safety Reports */}
          {activeTab === 'reports' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Women Safety Reports</h2>
              {filteredReports.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Location</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Issue Type</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReports.map((report) => (
                        <tr key={report._id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-800">{report.location}</td>
                          <td className="py-3 px-4">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                              {report.issueType}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600 text-sm max-w-md truncate">
                            {report.description}
                          </td>
                          <td className="py-3 px-4 text-gray-500 text-sm">
                            {new Date(report.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">No reports found</div>
              )}
            </div>
          )}

          {/* Volunteers */}
          {activeTab === 'volunteers' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Volunteers</h2>
              {filteredVolunteers.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Age</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">City</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Interest Area</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Joined Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredVolunteers.map((volunteer) => (
                        <tr key={volunteer._id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-800 font-semibold">{volunteer.name}</td>
                          <td className="py-3 px-4 text-gray-600">{volunteer.age}</td>
                          <td className="py-3 px-4 text-gray-600">{volunteer.city}</td>
                          <td className="py-3 px-4">
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                              {volunteer.interestArea}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-500 text-sm">
                            {new Date(volunteer.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">No volunteers found</div>
              )}
            </div>
          )}

          {/* Child Labour Reports */}
          {activeTab === 'child-reports' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Child Labour Reports</h2>
              {filteredChildReports.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Location</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredChildReports.map((report) => (
                        <tr key={report._id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-800">{report.location}</td>
                          <td className="py-3 px-4 text-gray-600 text-sm max-w-md">{report.description}</td>
                          <td className="py-3 px-4 text-gray-500 text-sm">
                            {new Date(report.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">No child labour reports found</div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default Admin;

