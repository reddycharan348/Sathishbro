import { motion } from 'motion/react';

export function CompaniesSection() {
  const companies = [
    { name: 'Google', logo: '🔍' },
    { name: 'Microsoft', logo: '🪟' },
    { name: 'Amazon', logo: '📦' },
    { name: 'TCS', logo: '💼' },
    { name: 'Infosys', logo: '🔷' },
    { name: 'Wipro', logo: '⚡' },
    { name: 'Accenture', logo: '🎯' },
    { name: 'Deloitte', logo: '💚' },
    { name: 'IBM', logo: '🔵' },
    { name: 'Cognizant', logo: '🟦' },
    { name: 'Tech Mahindra', logo: '🔶' },
    { name: 'HCL', logo: '🔺' },
  ];

  return (
    <div className="py-12 bg-surface/50 relative overflow-hidden theme-transition">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-cyan-500/5 to-blue-600/5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <p className="text-text-muted text-sm mb-6">Our students got placed at</p>
        </motion.div>

        {/* Scrolling companies */}
        <div className="relative overflow-hidden">
          <motion.div
            animate={{
              x: [0, -1920],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-6 sm:gap-12 items-center"
          >
            {[...companies, ...companies].map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 group"
              >
                <div className="flex items-center gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-surface backdrop-blur-sm border border-surface-border rounded-xl hover:border-blue-500/50 transition-all theme-transition">
                  <span className="text-xl sm:text-2xl">{company.logo}</span>
                  <span className="text-text-secondary whitespace-nowrap text-sm sm:text-base">{company.name}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
