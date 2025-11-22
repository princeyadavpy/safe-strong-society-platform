import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import WomenSafety from './pages/WomenSafety';
import Youth from './pages/Youth';
import ChildLabour from './pages/ChildLabour';
import Resources from './pages/Resources';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <motion.main
          className="flex-grow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/women-safety" element={<WomenSafety />} />
            <Route path="/youth" element={<Youth />} />
            <Route path="/child-labour" element={<ChildLabour />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </motion.main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;



