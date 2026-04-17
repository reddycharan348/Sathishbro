import { motion, AnimatePresence } from 'motion/react';
import { Code, Cpu, Zap, Cog, ChevronRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function ProjectIdeasSection() {
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);

  const departments = [
    {
      id: 'cse',
      name: 'Computer Science',
      shortName: 'CSE',
      icon: Code,
      color: 'from-blue-600 to-cyan-500',
      description: 'Full-stack, AI/ML, Cloud & Mobile Development',
    },
    {
      id: 'ece',
      name: 'Electronics & Communication',
      shortName: 'ECE',
      icon: Cpu,
      color: 'from-cyan-600 to-blue-500',
      description: 'IoT, Embedded Systems, VLSI & Signal Processing',
    },
    {
      id: 'eee',
      name: 'Electrical & Electronics',
      shortName: 'EEE',
      icon: Zap,
      color: 'from-blue-500 to-cyan-600',
      description: 'Power Systems, Automation & Renewable Energy',
    },
    {
      id: 'mec',
      name: 'Mechanical Engineering',
      shortName: 'MEC',
      icon: Cog,
      color: 'from-cyan-500 to-blue-600',
      description: 'CAD/CAM, Robotics, Thermal & Manufacturing',
    },
  ];

  const projectIdeas = {
    cse: [
      { title: 'AI-Powered Chatbot with NLP', difficulty: 'Advanced', duration: '4 weeks' },
      { title: 'E-Commerce Platform with Payment Gateway', difficulty: 'Intermediate', duration: '6 weeks' },
      { title: 'Real-Time Face Recognition System', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Social Media Analytics Dashboard', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Cloud-Based File Storage System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Machine Learning Price Predictor', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Mobile App with React Native', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'Blockchain-Based Voting System', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'AI Image Caption Generator', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Restaurant Management System', difficulty: 'Beginner', duration: '3 weeks' },
      { title: 'Online Learning Platform (LMS)', difficulty: 'Advanced', duration: '8 weeks' },
      { title: 'Stock Market Analysis Tool', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Video Streaming Platform', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Expense Tracker with Analytics', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Sentiment Analysis on Twitter Data', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Hospital Management System', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'Real-Time Chat Application', difficulty: 'Intermediate', duration: '3 weeks' },
      { title: 'Music Recommendation System', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Cryptocurrency Tracker Dashboard', difficulty: 'Intermediate', duration: '3 weeks' },
      { title: 'Traffic Sign Detection using CNN', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Blog Platform with CMS', difficulty: 'Beginner', duration: '3 weeks' },
      { title: 'Weather Forecasting App', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Task Management Tool (Trello Clone)', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Resume Builder with Templates', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Food Delivery App with GPS Tracking', difficulty: 'Advanced', duration: '7 weeks' },
    ],
    ece: [
      { title: 'IoT-Based Smart Home Automation', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'RFID-Based Attendance System', difficulty: 'Beginner', duration: '3 weeks' },
      { title: 'Wireless Power Transfer System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Arduino-Based Weather Station', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Gesture-Controlled Robot', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'VLSI Design of ALU using Verilog', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Voice-Controlled Home Automation', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Bluetooth-Based Smart Lock System', difficulty: 'Intermediate', duration: '3 weeks' },
      { title: 'Solar Tracking System with LDR', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Fire Alarm System using IoT', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'ECG Monitoring System with IoT', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Smart Irrigation System', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Line Follower Robot', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Digital Audio Processor', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'GPS Vehicle Tracking System', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Automatic Street Light Controller', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Metal Detector using Arduino', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Smart Parking System with IoT', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'Obstacle Avoiding Robot', difficulty: 'Beginner', duration: '3 weeks' },
      { title: 'Fingerprint-Based Voting System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'FM Transmitter and Receiver', difficulty: 'Intermediate', duration: '3 weeks' },
      { title: 'Patient Health Monitoring System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'DTMF-Controlled Robot', difficulty: 'Intermediate', duration: '3 weeks' },
      { title: 'Automatic Railway Gate Controller', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Smart Energy Meter with IoT', difficulty: 'Advanced', duration: '5 weeks' },
    ],
    eee: [
      { title: 'Solar Power Generation System', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'Automatic Power Factor Correction', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'MATLAB-Based Load Flow Analysis', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Wind Turbine Power Generation', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Electric Vehicle Charging Station', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Smart Grid with IoT Integration', difficulty: 'Advanced', duration: '8 weeks' },
      { title: 'Transformer Health Monitoring', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'SCADA System for Power Distribution', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Three-Phase Induction Motor Control', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Battery Management System (BMS)', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Energy Audit System for Buildings', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Maximum Power Point Tracking (MPPT)', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Automatic Voltage Regulator (AVR)', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Hybrid Solar-Wind Energy System', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Fault Detection in Transmission Lines', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'PLC-Based Industrial Automation', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Home Energy Management System', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Smart Inverter with Grid Sync', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Power Quality Analyzer', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Microgrid Control System', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Wireless Electricity Monitoring', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'LED-Based Street Lighting System', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'DC Motor Speed Control using PWM', difficulty: 'Beginner', duration: '2 weeks' },
      { title: 'Electromagnetic Braking System', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Lightning Protection System Design', difficulty: 'Advanced', duration: '5 weeks' },
    ],
    mec: [
      { title: 'CNC Machine Design in SolidWorks', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Robotic Arm with Pick and Place', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Solar Water Heater System', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Hydraulic Press Machine Design', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'Automatic Car Parking System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Hovercraft Model Design', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Wind Turbine Blade Design in ANSYS', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Pneumatic Scissor Lift Mechanism', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Heat Exchanger Design & Analysis', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Automatic Gear Transmission System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: '3D Printer Design & Fabrication', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Solar-Powered Refrigeration System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Automatic Welding Machine', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'Stirling Engine Model', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Hydraulic Crane Design', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Vehicle Suspension System Analysis', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Flywheel Energy Storage System', difficulty: 'Advanced', duration: '6 weeks' },
      { title: 'Conveyor Belt System Design', difficulty: 'Beginner', duration: '3 weeks' },
      { title: 'Tesla Turbine Design', difficulty: 'Advanced', duration: '7 weeks' },
      { title: 'Vertical Wind Turbine Design', difficulty: 'Intermediate', duration: '5 weeks' },
      { title: 'Pneumatic Bicycle Design', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Automatic Bottle Filling Machine', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Sheet Metal Bending Machine', difficulty: 'Intermediate', duration: '4 weeks' },
      { title: 'Gearbox Design using SolidWorks', difficulty: 'Advanced', duration: '5 weeks' },
      { title: 'Jet Engine Model Design', difficulty: 'Advanced', duration: '7 weeks' },
    ],
  };

  return (
    <div className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/30 text-purple-400 rounded-full text-sm mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Project Library
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            100+ Industry-Ready Project Ideas
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Choose from our curated collection of real-world projects across all engineering branches.
            Build your portfolio with hands-on experience.
          </p>
        </motion.div>

        {/* Department cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {departments.map((dept, index) => (
            <motion.button
              key={dept.id}
              onClick={() => setSelectedDepartment(selectedDepartment === dept.id ? null : dept.id)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative text-left ${
                selectedDepartment === dept.id ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className={`bg-slate-900/50 backdrop-blur-sm border rounded-2xl p-6 transition-all ${
                selectedDepartment === dept.id
                  ? 'border-blue-500 shadow-2xl shadow-blue-500/50'
                  : 'border-slate-800 hover:border-blue-500/50'
              }`}>
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${dept.color} mb-4 shadow-lg`}
                >
                  <dept.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl text-white mb-2">{dept.name}</h3>
                <p className="text-xs text-slate-500 mb-3">{dept.shortName}</p>
                <p className="text-sm text-slate-400 mb-4">{dept.description}</p>

                {/* Project count */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-400">
                    {projectIdeas[dept.id as keyof typeof projectIdeas].length} Projects
                  </span>
                  <ChevronRight className={`w-5 h-5 text-blue-400 transition-transform ${
                    selectedDepartment === dept.id ? 'rotate-90' : ''
                  }`} />
                </div>

                {/* Active indicator */}
                {selectedDepartment === dept.id && (
                  <motion.div
                    layoutId="activeDept"
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${dept.color}`}
                  />
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Projects list */}
        <AnimatePresence mode="wait">
          {selectedDepartment && (
            <motion.div
              key={selectedDepartment}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl text-white">
                    {departments.find(d => d.id === selectedDepartment)?.name} Projects
                  </h3>
                  <span className="px-4 py-2 bg-blue-600/10 border border-blue-500/30 text-blue-400 rounded-full text-sm">
                    {projectIdeas[selectedDepartment as keyof typeof projectIdeas].length} Available
                  </span>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projectIdeas[selectedDepartment as keyof typeof projectIdeas].map((project, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.02 }}
                      whileHover={{ y: -4 }}
                      className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-blue-500/50 transition-all group cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm text-white group-hover:text-blue-400 transition-colors flex-1">
                          {project.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`px-2 py-1 rounded ${
                          project.difficulty === 'Beginner'
                            ? 'bg-green-600/20 text-green-400'
                            : project.difficulty === 'Intermediate'
                            ? 'bg-amber-600/20 text-amber-400'
                            : 'bg-red-600/20 text-red-400'
                        }`}>
                          {project.difficulty}
                        </span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-400">{project.duration}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        {!selectedDepartment && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-slate-400 mb-4">
              Select any department above to explore 20+ project ideas
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
