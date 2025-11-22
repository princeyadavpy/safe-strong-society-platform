import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';
import AnimatedShapes from '../components/AnimatedShapes';
import InteractiveIcon from '../components/InteractiveIcon';
import DecorativeSVG from '../components/DecorativeSVG';
import WaveSeparator from '../components/WaveSeparator';

const Home = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
      },
    }),
  };

  const helpSteps = [
    {
      icon: '📚',
      title: 'Learn',
      description: 'Educate yourself about women safety, youth empowerment, and child rights',
    },
    {
      icon: '📢',
      title: 'Report',
      description: 'Report incidents and unsafe areas to help create safer communities',
    },
    {
      icon: '🤝',
      title: 'Volunteer',
      description: 'Join our community of volunteers and make a real difference',
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <AnimatedShapes />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-10 w-64 h-64 opacity-30 hidden md:block">
          <DecorativeSVG type="blob" />
        </div>
        <div className="absolute bottom-20 left-10 w-48 h-48 opacity-20 hidden md:block">
          <DecorativeSVG type="blob" />
        </div>
        <div className="container mx-auto text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Safe & Strong Society
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto"
          >
            Empowering communities through women safety, youth development, and child protection
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link to="/resources" className="btn-primary inline-block text-lg">
              Explore Platform
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Three Main Sections */}
      <section className="container mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Our Focus Areas
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Women Safety',
              description: 'Ensuring safe spaces and support for women across India',
              link: '/women-safety',
              gradient: 'from-pink-500 to-rose-600',
            },
            {
              title: 'Youth Zone',
              description: 'Empowering the next generation with skills and opportunities',
              link: '/youth',
              gradient: 'from-blue-500 to-cyan-600',
            },
            {
              title: 'Stop Child Labour',
              description: 'Protecting children and ensuring their right to education',
              link: '/child-labour',
              gradient: 'from-purple-500 to-indigo-600',
            },
          ].map((section, i) => (
            <motion.div
              key={section.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="card text-center"
            >
              <div className="mx-auto mb-4 flex justify-center">
                {section.title === 'Women Safety' && (
                  <InteractiveIcon icon="shield" color="pink" size={64} />
                )}
                {section.title === 'Youth Zone' && (
                  <InteractiveIcon icon="star" color="blue" size={64} />
                )}
                {section.title === 'Stop Child Labour' && (
                  <InteractiveIcon icon="heart" color="purple" size={64} />
                )}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">{section.title}</h3>
              <p className="text-gray-600 mb-6">{section.description}</p>
              <Link
                to={section.link}
                className={`btn-primary bg-gradient-to-r ${section.gradient}`}
              >
                Learn More
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Wave Separator */}
      <div className="my-16">
        <WaveSeparator color="blue" />
      </div>

      {/* How You Can Help */}
      <section className="container mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12 text-gray-800"
        >
          How You Can Help
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {helpSteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="card text-center"
            >
              <div className="mb-4 flex justify-center">
                {step.title === 'Learn' && (
                  <InteractiveIcon icon="lightbulb" color="yellow" size={56} />
                )}
                {step.title === 'Report' && (
                  <InteractiveIcon icon="hand" color="orange" size={56} />
                )}
                {step.title === 'Volunteer' && (
                  <InteractiveIcon icon="users" color="green" size={56} />
                )}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

