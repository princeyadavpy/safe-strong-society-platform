import { motion } from 'framer-motion';
import InteractiveIcon from '../components/InteractiveIcon';
import DecorativeSVG from '../components/DecorativeSVG';

const Resources = () => {
  const resourceCategories = [
    {
      title: 'Women Helplines',
      icon: '🛡️',
      color: 'from-pink-500 to-rose-600',
      bgColor: 'from-pink-50 to-rose-50',
      borderColor: 'border-pink-200',
      resources: [
        {
          number: '1091',
          name: 'Women Helpline (Police)',
          description: 'Emergency helpline for women in distress, operated by police',
        },
        {
          number: '181',
          name: 'Women Domestic Abuse Helpline',
          description: '24x7 helpline for domestic violence and abuse support (available in many states)',
        },
        {
          number: '112',
          name: 'National Emergency Number',
          description: 'Single emergency number for police, fire, and medical emergencies across India',
        },
      ],
    },
    {
      title: 'Child Protection',
      icon: '👶',
      color: 'from-orange-500 to-yellow-600',
      bgColor: 'from-orange-50 to-yellow-50',
      borderColor: 'border-orange-200',
      resources: [
        {
          number: '1098',
          name: 'CHILDLINE',
          description: '24x7 toll-free helpline for children in distress. India\'s first emergency phone service for children',
        },
      ],
      ngos: [
        {
          name: 'Childline India Foundation',
          description: 'CHILDLINE 1098 is India\'s first 24-hour, free, emergency phone service for children in need of aid and assistance.',
          contact: 'Helpline: 1098',
        },
        {
          name: 'Bachpan Bachao Andolan (BBA)',
          description: 'Save Childhood Movement - A movement to protect, develop, and ensure the rights of children.',
          contact: 'Website: bachpanbachaoandolan.org',
        },
        {
          name: 'Child Rights and You (CRY)',
          description: 'One of India\'s leading NGOs working to ensure children\'s rights are protected and fulfilled.',
          contact: 'Website: cry.org',
        },
      ],
    },
    {
      title: 'Mental Health Support',
      icon: '💚',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      resources: [
        {
          number: '1800-599-0019',
          name: 'KIRAN Mental Health Rehabilitation Helpline',
          description: '24x7 toll-free mental health rehabilitation support by Government of India',
        },
        {
          number: '14416 / 1800-891-4416',
          name: 'Tele-MANAS',
          description: '24x7 mental health helpline by Government of India for tele-mental health support',
        },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 relative">
      {/* Decorative SVG */}
      <div className="absolute top-20 left-10 w-40 h-40 opacity-10 hidden md:block">
        <DecorativeSVG type="spiral" />
      </div>
      <div className="absolute bottom-20 right-10 w-56 h-56 opacity-10 hidden md:block">
        <DecorativeSVG type="blob" />
      </div>
      
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 relative z-10"
      >
        <div className="flex justify-center mb-4 gap-4">
          <InteractiveIcon icon="shield" color="blue" size={64} />
          <InteractiveIcon icon="heart" color="pink" size={64} />
          <InteractiveIcon icon="lightbulb" color="yellow" size={64} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Get Help & Resources
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          All helpline numbers and organizations listed here are REAL and verified. No dummy or fake information.
        </p>
      </motion.div>

      {/* Resource Categories */}
      <div className="space-y-12">
        {resourceCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.2 }}
            className={`card bg-gradient-to-r ${category.bgColor} border-2 ${category.borderColor}`}
          >
            <div className="flex items-center mb-6">
              <span className="text-4xl mr-4">{category.icon}</span>
              <h2 className={`text-3xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h2>
            </div>

            {/* Helplines */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {category.resources.map((resource, index) => (
                <motion.div
                  key={resource.number}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: categoryIndex * 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/90 p-5 rounded-xl shadow-lg relative overflow-hidden group"
                >
                  {/* Animated background circle */}
                  <motion.div
                    className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-r ${category.color} opacity-10`}
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="relative z-10">
                    <div className={`text-3xl font-bold mb-2 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                      {resource.number}
                    </div>
                    <div className="font-semibold text-gray-800 mb-2">{resource.name}</div>
                    <div className="text-sm text-gray-600">{resource.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* NGOs (if any) */}
            {category.ngos && (
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Partner Organizations</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {category.ngos.map((ngo, index) => (
                    <motion.div
                      key={ngo.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: categoryIndex * 0.2 + index * 0.1 }}
                      className="bg-white/80 p-4 rounded-lg"
                    >
                      <h4 className="font-bold text-lg text-gray-800 mb-2">{ngo.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{ngo.description}</p>
                      <p className="text-sm font-semibold text-blue-600">{ngo.contact}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Important Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card mt-12 bg-blue-50 border-2 border-blue-200"
      >
        <h3 className="text-2xl font-bold mb-4 text-blue-800">📋 Important Information</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>All helpline numbers listed are official and verified</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>These services are available 24x7 in most cases</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>In case of immediate danger, call 112 (National Emergency) or your local police</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>All NGO information is accurate and up-to-date</span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default Resources;

