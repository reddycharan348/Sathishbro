import {
  Code, Database, Layout, TestTube, Cpu, Zap, Layers, PenTool,
  ChevronDown, ChevronUp, CheckCircle2, Clock, Target, Award, BookOpen,
  Briefcase, Star, Download, TrendingUp, Search, Users,
  Rocket, ArrowRight, Play, Flame, Trophy,
  Lightbulb, Wrench, GitBranch, Map, CheckCircle,
  ChevronRight, X, Info, PlayCircle, FileText, Package, CalendarDays,
  GraduationCap, Building2, MessageSquare,
} from 'lucide-react';

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

type CourseTab = 'curriculum' | 'projects' | 'career' | 'tools';

const PHASES = ['Foundation', 'Core', 'Advanced', 'Capstone'] as const;

const PHASE_CONFIG: Record<string, { bg: string; border: string; text: string; dot: string; gradient: string }> = {
  Foundation: { bg: 'bg-blue-900/40',  border: 'border-blue-700/50',  text: 'text-blue-300',  dot: 'bg-blue-400',  gradient: 'from-blue-700 to-blue-500' },
  Core:       { bg: 'bg-blue-800/30',  border: 'border-blue-600/40',  text: 'text-blue-300',  dot: 'bg-blue-400',  gradient: 'from-blue-600 to-cyan-500' },
  Advanced:   { bg: 'bg-cyan-900/30',  border: 'border-cyan-700/40',  text: 'text-cyan-300',  dot: 'bg-cyan-400',  gradient: 'from-cyan-600 to-blue-500' },
  Capstone:   { bg: 'bg-cyan-800/20',  border: 'border-cyan-600/30',  text: 'text-cyan-300',  dot: 'bg-cyan-400',  gradient: 'from-blue-500 to-cyan-400' },
};

const courses = [
  {
    id: 'java',
    title: 'Java Programming',
    shortTitle: 'JAVA',
    icon: Code,
    tagline: 'Build robust backend applications using the world\'s most widely used language',
    difficulty: 'beginner' as const,
    duration: '12 Weeks',
    hoursPerWeek: '8–10 hrs/wk',
    rating: 4.8,
    students: '520+',
    jobSalary: '₹4–10 LPA',
    hotBadge: '🔥 Most Popular',
    mentor: { name: 'Kiran Sharma', role: 'Sr. Java Developer', company: 'TCS', exp: '8 yrs exp' },
    prerequisites: ['Basic programming knowledge', 'Understanding of variables & loops'],
    learningOutcomes: [
      'Master Java fundamentals and all OOP concepts',
      'Build database-driven applications with JDBC',
      'Implement multithreading & exception handling',
      'Create production-ready CRUD applications',
      'Write clean, maintainable enterprise-level code',
    ],
    skillsGained: ['Java SE', 'OOP Concepts', 'JDBC', 'Collections', 'Multithreading', 'Exception Handling'],
    tools: ['IntelliJ IDEA', 'Eclipse', 'Maven', 'MySQL', 'Git', 'Postman'],
    careerPaths: ['Java Developer', 'Backend Developer', 'Software Engineer', 'Android Developer'],
    topRecruiters: ['TCS', 'Infosys', 'Wipro', 'Cognizant', 'HCL'],
    interviewTopics: ['OOP Concepts', 'Collections Framework', 'Exception Handling', 'Multithreading', 'JDBC & SQL'],
    projectExamples: [
      { name: 'Student Management System', desc: 'Full CRUD application using JDBC and MySQL', level: 'Mid' },
      { name: 'E-commerce Backend', desc: 'REST API design with database integration', level: 'Advanced' },
      { name: 'Library Management System', desc: 'OOP design with file handling', level: 'Beginner' },
      { name: 'Banking Console App', desc: 'Collections and Threads for real-time simulation', level: 'Mid' },
    ],
    certification: 'EduPulseX Java Developer Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'Java Basics',               subtitle: 'JDK, JVM, variables and data types',                 topics: ['JDK Setup', 'JVM Architecture', 'Data Types', 'Type Casting'] },
      { week: 2,  phase: 'Foundation', title: 'Control Flow',               subtitle: 'Operators, control statements and loops',            topics: ['Arithmetic Ops', 'if / else / switch', 'for / while loops', 'break & continue'] },
      { week: 3,  phase: 'Foundation', title: 'Arrays, Strings & Methods',  subtitle: 'Arrays, String class and method overloading',        topics: ['1D & 2D Arrays', 'String methods', 'StringBuilder', 'Method overloading'] },
      { week: 4,  phase: 'Core',       title: 'OOP Fundamentals',           subtitle: 'Classes, objects, constructors and inheritance',     topics: ['Classes & Objects', 'this keyword', 'Constructors', 'Inheritance types'] },
      { week: 5,  phase: 'Core',       title: 'OOP Advanced Concepts',      subtitle: 'Polymorphism, abstraction and interfaces',           topics: ['Method overriding', 'Abstract class', 'Interfaces', 'Encapsulation'] },
      { week: 6,  phase: 'Core',       title: 'Exception Handling',         subtitle: 'Exceptions, packages and access modifiers',          topics: ['try / catch / finally', 'Custom exceptions', 'Packages', 'Access modifiers'] },
      { week: 7,  phase: 'Core',       title: 'Collections Framework',      subtitle: 'List, Set, Map and Iterator deep dive',              topics: ['ArrayList', 'LinkedList', 'HashMap', 'TreeSet & Iterator'] },
      { week: 8,  phase: 'Advanced',   title: 'Multithreading',             subtitle: 'Concurrency basics and thread lifecycle',            topics: ['Thread class', 'Runnable', 'Synchronization', 'Thread lifecycle'] },
      { week: 9,  phase: 'Advanced',   title: 'File Handling',              subtitle: 'File I/O and object serialization',                  topics: ['File I/O', 'BufferedReader', 'Serialization', 'Object streams'] },
      { week: 10, phase: 'Advanced',   title: 'JDBC & Databases',           subtitle: 'Database connection and CRUD queries',               topics: ['JDBC setup', 'PreparedStatement', 'ResultSet', 'Connection pooling'] },
      { week: 11, phase: 'Capstone',   title: 'Mini Project',               subtitle: 'Full CRUD application built from scratch',           topics: ['Project planning', 'DB design', 'Implementation', 'Testing'] },
      { week: 12, phase: 'Capstone',   title: 'Interview Preparation',      subtitle: 'Top questions, mock tests and revision',             topics: ['Top 50 Q&A', 'Coding challenges', 'Mock interview', 'Certificate'] },
    ],
  },
  {
    id: 'python',
    title: 'Python Programming',
    shortTitle: 'PYTHON',
    icon: Database,
    tagline: 'From scripting to data science — master the most versatile language in the world',
    difficulty: 'beginner' as const,
    duration: '12 Weeks',
    hoursPerWeek: '8–10 hrs/wk',
    rating: 4.9,
    students: '650+',
    jobSalary: '₹4–12 LPA',
    hotBadge: '⭐ Top Rated',
    mentor: { name: 'Priya Nair', role: 'Data Engineer', company: 'Infosys', exp: '6 yrs exp' },
    prerequisites: ['No prior programming needed', 'Basic computer skills'],
    learningOutcomes: [
      'Master Python syntax, data structures and OOP',
      'Perform data analysis with Pandas and NumPy',
      'Create visualizations with Matplotlib and Seaborn',
      'Automate repetitive tasks and build CLI tools',
      'Build real-world data analysis projects end-to-end',
    ],
    skillsGained: ['Python 3', 'NumPy', 'Pandas', 'Matplotlib', 'OOP', 'Automation'],
    tools: ['PyCharm', 'Jupyter Notebook', 'VS Code', 'Anaconda', 'Git'],
    careerPaths: ['Python Developer', 'Data Analyst', 'Automation Engineer', 'ML Engineer'],
    topRecruiters: ['Amazon', 'Flipkart', 'Infosys', 'Mu Sigma', 'Accenture'],
    interviewTopics: ['Data Structures', 'OOP in Python', 'Pandas & NumPy', 'File Handling', 'OOPS Design'],
    projectExamples: [
      { name: 'Data Analysis Dashboard', desc: 'Pandas and Matplotlib on a real dataset', level: 'Mid' },
      { name: 'Web Scraper', desc: 'BeautifulSoup and requests for data extraction', level: 'Mid' },
      { name: 'Task Automation Scripts', desc: 'Automating file and system operations', level: 'Beginner' },
      { name: 'EDA on Real Dataset', desc: 'Full exploratory data analysis pipeline', level: 'Advanced' },
    ],
    certification: 'EduPulseX Python Developer Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'Python Fundamentals',        subtitle: 'Syntax, variables, data types and I/O',              topics: ['Python setup', 'Variables', 'Data types', 'Input / Output'] },
      { week: 2,  phase: 'Foundation', title: 'Data Collections',           subtitle: 'Lists, tuples, sets and dictionaries',               topics: ['List operations', 'Tuple immutability', 'Set operations', 'Dict methods'] },
      { week: 3,  phase: 'Foundation', title: 'Control Structures',         subtitle: 'Conditionals, loops and comprehensions',             topics: ['if / elif / else', 'for loop', 'while loop', 'List comprehensions'] },
      { week: 4,  phase: 'Core',       title: 'Functions & Lambdas',        subtitle: 'def, lambda, recursion and special args',            topics: ['def & return', 'lambda functions', 'Recursion', '*args / **kwargs'] },
      { week: 5,  phase: 'Core',       title: 'Object-Oriented Python',     subtitle: 'Classes, inheritance and polymorphism',              topics: ['Classes & objects', 'Inheritance', 'Polymorphism', 'Dunder methods'] },
      { week: 6,  phase: 'Core',       title: 'File Handling & Exceptions', subtitle: 'File I/O, CSV handling and error management',        topics: ['open / read / write', 'CSV handling', 'try / except', 'Custom exceptions'] },
      { week: 7,  phase: 'Core',       title: 'Modules & Packages',         subtitle: 'import system, pip and virtual environments',        topics: ['import system', 'Standard library', 'pip install', 'Virtual env'] },
      { week: 8,  phase: 'Advanced',   title: 'NumPy',                      subtitle: 'Arrays, vectorization and linear algebra',           topics: ['ndarray', 'Vectorization', 'Slicing', 'Linear algebra'] },
      { week: 9,  phase: 'Advanced',   title: 'Pandas',                     subtitle: 'DataFrames, groupby and data merging',               topics: ['DataFrame ops', 'groupby', 'merge / join', 'Missing data'] },
      { week: 10, phase: 'Advanced',   title: 'Data Visualization',         subtitle: 'Matplotlib, Seaborn and advanced charting',          topics: ['Line / bar charts', 'Heatmaps', 'Subplots', 'Seaborn'] },
      { week: 11, phase: 'Capstone',   title: 'Capstone Project',           subtitle: 'Data analysis or automation project',                topics: ['Dataset selection', 'EDA', 'Visualization', 'Final report'] },
      { week: 12, phase: 'Capstone',   title: 'Interview Preparation',      subtitle: 'HackerRank challenges and mock Q&A',                 topics: ['HackerRank', 'Mock tests', 'Top 50 Q&A', 'Certificate'] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Web Dev',
    shortTitle: 'FRONTEND',
    icon: Layout,
    tagline: 'Build stunning, responsive websites using modern HTML, CSS and JavaScript',
    difficulty: 'beginner' as const,
    duration: '12 Weeks',
    hoursPerWeek: '10–12 hrs/wk',
    rating: 4.7,
    students: '780+',
    jobSalary: '₹3–9 LPA',
    hotBadge: '🚀 High Demand',
    mentor: { name: 'Arun Verma', role: 'Frontend Lead', company: 'Wipro', exp: '7 yrs exp' },
    prerequisites: ['Basic computer literacy', 'Interest in web development'],
    learningOutcomes: [
      'Build fully responsive websites from scratch',
      'Master modern CSS — Flexbox, Grid and animations',
      'Create interactive web apps with JavaScript',
      'Deploy professional portfolio websites online',
      'Understand Chrome DevTools and performance basics',
    ],
    skillsGained: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Responsive Design', 'DOM API', 'Fetch API'],
    tools: ['VS Code', 'Chrome DevTools', 'Git', 'Figma', 'Netlify', 'GitHub'],
    careerPaths: ['Frontend Developer', 'Web Developer', 'UI Developer', 'React Developer (next step)'],
    topRecruiters: ['TCS', 'Capgemini', 'Publicis Sapient', 'Nagarro', 'Mphasis'],
    interviewTopics: ['Box Model & Specificity', 'JavaScript Closures', 'Event Loop', 'DOM Manipulation', 'ES6+ Features'],
    projectExamples: [
      { name: 'Personal Portfolio Website', desc: 'Responsive site with HTML, CSS and JS', level: 'Beginner' },
      { name: 'E-commerce Landing Page', desc: 'Fully responsive with smooth animations', level: 'Mid' },
      { name: 'Interactive Dashboard', desc: 'DOM manipulation with Fetch API data', level: 'Mid' },
      { name: 'Weather App', desc: 'Real API integration with a dynamic UI', level: 'Advanced' },
    ],
    certification: 'EduPulseX Frontend Developer Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'HTML Fundamentals',          subtitle: 'Tags, attributes and document structure',            topics: ['Semantic tags', 'Headings & paragraphs', 'Links & images', 'Lists'] },
      { week: 2,  phase: 'Foundation', title: 'HTML Forms & Tables',        subtitle: 'Forms, tables and semantic HTML5 elements',          topics: ['Form elements', 'Table layout', 'HTML5 semantics', 'Accessibility'] },
      { week: 3,  phase: 'Foundation', title: 'CSS Basics',                 subtitle: 'Selectors, box model and core properties',           topics: ['Selectors', 'Box model', 'Colors & fonts', 'Specificity'] },
      { week: 4,  phase: 'Core',       title: 'CSS Layout Systems',         subtitle: 'Flexbox and CSS Grid layout mastery',                topics: ['flex-container', 'flex-item', 'grid-template', 'Grid areas'] },
      { week: 5,  phase: 'Core',       title: 'Responsive Design',          subtitle: 'Mobile-first approach and media queries',            topics: ['Mobile-first', 'Breakpoints', 'Fluid layouts', 'Viewport units'] },
      { week: 6,  phase: 'Core',       title: 'JavaScript Basics',          subtitle: 'Variables, data types, operators and loops',         topics: ['var / let / const', 'Data types', 'Operators', 'Conditionals & loops'] },
      { week: 7,  phase: 'Core',       title: 'Functions & DOM',            subtitle: 'Functions, scope, closures and the DOM API',         topics: ['Functions', 'Scope & closure', 'document API', 'querySelector'] },
      { week: 8,  phase: 'Advanced',   title: 'Events & Form Validation',   subtitle: 'Event listeners, delegation and validation',         topics: ['Event types', 'Event delegation', 'preventDefault', 'Form validation'] },
      { week: 9,  phase: 'Advanced',   title: 'Modern JavaScript (ES6+)',   subtitle: 'Arrow functions, destructuring and more',            topics: ['Arrow functions', 'Destructuring', 'Spread / rest', 'Template literals'] },
      { week: 10, phase: 'Advanced',   title: 'Fetch API & Async JS',       subtitle: 'Promises, async/await and JSON handling',            topics: ['fetch()', 'Promises', 'async / await', 'JSON handling'] },
      { week: 11, phase: 'Capstone',   title: 'Portfolio Project',          subtitle: 'Build, style and deploy your portfolio site',        topics: ['Design mockup', 'Full build', 'Responsive', 'Animations'] },
      { week: 12, phase: 'Capstone',   title: 'Deployment & Interview Prep', subtitle: 'Deploy to Netlify and crack the interview',         topics: ['Page speed', 'Netlify deploy', 'GitHub Pages', 'Mock interviews'] },
    ],
  },
  {
    id: 'testing',
    title: 'Software Testing',
    shortTitle: 'TESTING',
    icon: TestTube,
    tagline: 'Ensure software quality with manual and automated testing using industry tools',
    difficulty: 'intermediate' as const,
    duration: '12 Weeks',
    hoursPerWeek: '8–10 hrs/wk',
    rating: 4.6,
    students: '340+',
    jobSalary: '₹4–9 LPA',
    hotBadge: '📋 High Hiring',
    mentor: { name: 'Deepa Raj', role: 'QA Lead', company: 'Cognizant', exp: '9 yrs exp' },
    prerequisites: ['Basic software understanding', 'SDLC knowledge is helpful'],
    learningOutcomes: [
      'Master manual and automated testing techniques',
      'Write effective test cases and professional bug reports',
      'Use Selenium WebDriver for end-to-end automation',
      'Work efficiently in Agile and Scrum environments',
      'Build and maintain reusable automation frameworks',
    ],
    skillsGained: ['Manual Testing', 'Selenium WebDriver', 'TestNG', 'Agile / Scrum', 'JIRA', 'API Testing'],
    tools: ['Selenium', 'JIRA', 'TestNG', 'JUnit', 'Postman', 'Eclipse'],
    careerPaths: ['QA Engineer', 'Test Automation Engineer', 'SDET', 'QA Analyst'],
    topRecruiters: ['Cognizant', 'Capgemini', 'IBM', 'HCL', 'Wipro'],
    interviewTopics: ['Test Case Design', 'Bug Lifecycle', 'Selenium Locators', 'TestNG Annotations', 'API Testing'],
    projectExamples: [
      { name: 'E-commerce Test Suite', desc: 'Complete manual test cases for an online store', level: 'Mid' },
      { name: 'Selenium Automation Framework', desc: 'Page Object Model with TestNG', level: 'Advanced' },
      { name: 'API Testing Suite', desc: 'Postman collections with assertions', level: 'Mid' },
      { name: 'Regression Test Pack', desc: 'End-to-end automated regression suite', level: 'Advanced' },
    ],
    certification: 'EduPulseX Software Testing Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'SDLC & STLC',                subtitle: 'Software development and testing life cycles',        topics: ['SDLC phases', 'STLC phases', 'Testing types', 'QA vs QC'] },
      { week: 2,  phase: 'Foundation', title: 'Test Case Design',            subtitle: 'Test scenarios, cases and design techniques',         topics: ['Test scenarios', 'Test cases', 'Boundary value', 'Equivalence partitioning'] },
      { week: 3,  phase: 'Foundation', title: 'Defect Life Cycle',           subtitle: 'Bug attributes, severity, priority and JIRA',         topics: ['Bug attributes', 'Severity vs Priority', 'JIRA basics', 'Bug reporting'] },
      { week: 4,  phase: 'Core',       title: 'Functional Testing',          subtitle: 'Functional, smoke, sanity and regression testing',     topics: ['Smoke testing', 'Sanity testing', 'Regression cycles', 'Test execution'] },
      { week: 5,  phase: 'Core',       title: 'Non-Functional Testing',      subtitle: 'Performance, security and compatibility testing',      topics: ['Performance basics', 'Security testing', 'Usability', 'Compatibility'] },
      { week: 6,  phase: 'Core',       title: 'Agile & Scrum for QA',        subtitle: 'Sprint testing, ceremonies and user stories',          topics: ['Scrum ceremonies', 'Sprint testing', 'User stories', 'Definition of Done'] },
      { week: 7,  phase: 'Advanced',   title: 'Selenium Basics',             subtitle: 'Setup, browser drivers and element locators',          topics: ['Selenium setup', 'Browser drivers', 'Locators', 'First test script'] },
      { week: 8,  phase: 'Advanced',   title: 'Selenium Advanced',           subtitle: 'WebElement actions, waits and alerts handling',        topics: ['WebElement actions', 'Explicit waits', 'Dropdowns & Alerts', 'iFrames'] },
      { week: 9,  phase: 'Advanced',   title: 'TestNG Framework',            subtitle: 'Annotations, groups and DataProvider usage',           topics: ['@Test annotation', 'Groups', 'DataProvider', 'TestNG XML'] },
      { week: 10, phase: 'Advanced',   title: 'Automation Framework Design', subtitle: 'POM pattern, reporting and CI integration',           topics: ['POM design', 'Reusable methods', 'Reporting', 'CI integration'] },
      { week: 11, phase: 'Capstone',   title: 'Automation Project',          subtitle: 'Build a complete test automation suite',               topics: ['Test planning', 'Framework build', 'Test execution', 'Report generation'] },
      { week: 12, phase: 'Capstone',   title: 'Interview Preparation',       subtitle: 'Scenario-based questions and mock sessions',           topics: ['Top 50 Q&A', 'Scenario-based', 'Resume tips', 'Certificate'] },
    ],
  },
  {
    id: 'iot',
    title: 'Internet of Things',
    shortTitle: 'IoT',
    icon: Zap,
    tagline: 'Connect the physical world to the cloud — build smart systems with Arduino and ESP32',
    difficulty: 'intermediate' as const,
    duration: '12 Weeks',
    hoursPerWeek: '10–12 hrs/wk',
    rating: 4.8,
    students: '290+',
    jobSalary: '₹5–11 LPA',
    hotBadge: '📡 Industry Boom',
    mentor: { name: 'Sandeep Reddy', role: 'IoT Architect', company: 'Bosch', exp: '10 yrs exp' },
    prerequisites: ['Basic electronics knowledge', 'C programming basics'],
    learningOutcomes: [
      'Design and build complete IoT systems from scratch',
      'Program Arduino and ESP32 microcontrollers',
      'Implement cloud-connected IoT with real dashboards',
      'Use IoT protocols: MQTT, HTTP and CoAP',
      'Apply IoT security fundamentals in real projects',
    ],
    skillsGained: ['Arduino', 'ESP32', 'MQTT Protocol', 'Sensor Integration', 'Cloud IoT', 'Node-RED'],
    tools: ['Arduino IDE', 'ThingSpeak', 'Blynk', 'MQTT Broker', 'Node-RED', 'Fritzing'],
    careerPaths: ['IoT Developer', 'Embedded IoT Engineer', 'IoT Solutions Architect', 'Smart Systems Engineer'],
    topRecruiters: ['Bosch', 'Siemens', 'Honeywell', 'L&T', 'Tata Technologies'],
    interviewTopics: ['IoT Architecture', 'MQTT Protocol', 'Sensor Interfacing', 'ESP32 Programming', 'Cloud Platforms'],
    projectExamples: [
      { name: 'Smart Home System', desc: 'ESP32 and Blynk app for home automation', level: 'Mid' },
      { name: 'Weather Monitoring Station', desc: 'Sensors with ThingSpeak cloud dashboard', level: 'Beginner' },
      { name: 'Industrial IoT Dashboard', desc: 'MQTT and Node-RED real-time monitoring', level: 'Advanced' },
      { name: 'Smart Agriculture System', desc: 'Soil moisture with cloud alert system', level: 'Advanced' },
    ],
    certification: 'EduPulseX IoT Developer Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'IoT Fundamentals',            subtitle: 'Architecture, layers and real-world use cases',       topics: ['IoT layers', 'Use cases', 'Edge vs Cloud', 'IoT ecosystem'] },
      { week: 2,  phase: 'Foundation', title: 'Arduino Basics',              subtitle: 'GPIO programming and the Arduino IDE',                topics: ['Arduino IDE', 'Digital I/O', 'PWM', 'Serial monitor'] },
      { week: 3,  phase: 'Foundation', title: 'Sensors & Actuators',         subtitle: 'Interfacing real sensors and output devices',         topics: ['DHT11 / DHT22', 'Ultrasonic', 'Servo motor', 'Relay module'] },
      { week: 4,  phase: 'Core',       title: 'ESP32 / ESP8266',             subtitle: 'Wi-Fi enabled microcontroller programming',           topics: ['ESP32 pinout', 'Wi-Fi setup', 'HTTP requests', 'JSON parsing'] },
      { week: 5,  phase: 'Core',       title: 'Communication Protocols',     subtitle: 'UART, I2C, SPI and Bluetooth BLE',                    topics: ['UART', 'I2C', 'SPI', 'Bluetooth BLE'] },
      { week: 6,  phase: 'Core',       title: 'IoT Messaging Protocols',     subtitle: 'MQTT, HTTP and CoAP in depth',                        topics: ['MQTT broker', 'Pub / Sub model', 'REST APIs', 'QoS levels'] },
      { week: 7,  phase: 'Advanced',   title: 'Cloud Platforms',             subtitle: 'ThingSpeak, Blynk and data logging setup',            topics: ['ThingSpeak fields', 'Blynk app', 'Data logging', 'Alerts'] },
      { week: 8,  phase: 'Advanced',   title: 'Node-RED',                    subtitle: 'Visual flow programming and dashboards',              topics: ['Flow editor', 'MQTT node', 'Dashboard UI', 'Function nodes'] },
      { week: 9,  phase: 'Advanced',   title: 'IoT Security',                subtitle: 'Authentication, encryption and secure OTA',           topics: ['Auth & encryption', 'TLS / SSL', 'Secure OTA', 'Vulnerability basics'] },
      { week: 10, phase: 'Advanced',   title: 'Smart System Design',         subtitle: 'Edge computing and low-power architecture',           topics: ['System architecture', 'Offline processing', 'Low power', 'Scalability'] },
      { week: 11, phase: 'Capstone',   title: 'Capstone Project',            subtitle: 'Build and deploy a complete IoT system',              topics: ['Problem statement', 'Circuit design', 'Cloud integration', 'Demo'] },
      { week: 12, phase: 'Capstone',   title: 'Interview Preparation',       subtitle: 'Optimization, documentation and mock Q&A',            topics: ['Power optimization', 'Documentation', 'Top Q&A', 'Certificate'] },
    ],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems',
    shortTitle: 'EMBEDDED',
    icon: Cpu,
    tagline: 'Master microcontrollers, RTOS and hardware-software integration for real systems',
    difficulty: 'advanced' as const,
    duration: '12 Weeks',
    hoursPerWeek: '12–15 hrs/wk',
    rating: 4.7,
    students: '180+',
    jobSalary: '₹6–14 LPA',
    hotBadge: '🏆 Premium Track',
    mentor: { name: 'Rahul Mishra', role: 'Firmware Engineer', company: 'Qualcomm', exp: '11 yrs exp' },
    prerequisites: ['C programming', 'Digital electronics', 'Microcontroller basics'],
    learningOutcomes: [
      'Design embedded systems with microcontrollers',
      'Master Embedded C and real-time programming',
      'Implement communication protocols (UART, SPI, I2C)',
      'Work with RTOS for complex multi-task systems',
      'Debug hardware and firmware using professional tools',
    ],
    skillsGained: ['Embedded C', 'Microcontrollers', 'RTOS', 'UART / SPI / I2C', 'Debugging', 'Low-level Programming'],
    tools: ['Keil uVision', 'STM32CubeIDE', 'MPLAB X', 'Proteus', 'Logic Analyzer', 'Oscilloscope'],
    careerPaths: ['Embedded Engineer', 'Firmware Developer', 'Hardware Engineer', 'BSP Developer'],
    topRecruiters: ['Qualcomm', 'Texas Instruments', 'NXP', 'STMicroelectronics', 'Intel'],
    interviewTopics: ['Memory Mapped I/O', 'Interrupt Handling', 'RTOS Concepts', 'Communication Protocols', 'Bit Manipulation'],
    projectExamples: [
      { name: 'RTOS-based System', desc: 'FreeRTOS with multi-task scheduling', level: 'Advanced' },
      { name: 'Industrial Controller', desc: 'PLC-like logic with a microcontroller', level: 'Advanced' },
      { name: 'Serial Communication Module', desc: 'UART and SPI protocol integration', level: 'Mid' },
      { name: 'Motor Speed Controller', desc: 'PWM and feedback loop control', level: 'Mid' },
    ],
    certification: 'EduPulseX Embedded Systems Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'Embedded Systems Overview',   subtitle: 'Architecture, MCU vs MPU and peripherals',           topics: ['MCU vs MPU', 'Harvard / Von Neumann', 'Peripherals', 'Memory types'] },
      { week: 2,  phase: 'Foundation', title: 'Microcontroller Registers',   subtitle: 'Registers, memory map and toolchain setup',          topics: ['Register architecture', 'Flash vs SRAM', 'Datasheet reading', 'Toolchain setup'] },
      { week: 3,  phase: 'Foundation', title: 'Embedded C Fundamentals',     subtitle: 'Volatile, pointers and bit manipulation',            topics: ['volatile keyword', 'Bit manipulation', 'Pointers', 'Memory model'] },
      { week: 4,  phase: 'Core',       title: 'GPIO Programming',            subtitle: 'Digital input / output and port manipulation',       topics: ['GPIO configuration', 'LED / Button', 'Pull-up / Pull-down', 'Port manipulation'] },
      { week: 5,  phase: 'Core',       title: 'Timers & PWM',                subtitle: 'Timer modes, input capture and PWM generation',      topics: ['Timer modes', 'Input capture', 'PWM generation', 'Frequency measurement'] },
      { week: 6,  phase: 'Core',       title: 'Interrupt Handling',          subtitle: 'ISR writing, NVIC configuration and debouncing',     topics: ['ISR writing', 'Priority levels', 'NVIC config', 'Debouncing'] },
      { week: 7,  phase: 'Advanced',   title: 'UART, SPI & I2C',             subtitle: 'Serial communication protocol deep dive',            topics: ['UART config', 'SPI master / slave', 'I2C addressing', 'Protocol debugging'] },
      { week: 8,  phase: 'Advanced',   title: 'ADC, DAC & Sensors',          subtitle: 'Analog-to-digital conversion and sensor calibration', topics: ['ADC sampling', 'DAC output', 'Sensor calibration', 'Signal conditioning'] },
      { week: 9,  phase: 'Advanced',   title: 'RTOS Fundamentals',           subtitle: 'FreeRTOS tasks, queues and semaphores',              topics: ['FreeRTOS basics', 'Task creation', 'Queues', 'Mutexes'] },
      { week: 10, phase: 'Advanced',   title: 'Embedded Debugging',          subtitle: 'JTAG / SWD, breakpoints and logic analyzer',         topics: ['JTAG / SWD', 'Breakpoints', 'Logic analyzer', 'Common bugs'] },
      { week: 11, phase: 'Capstone',   title: 'Capstone Project',            subtitle: 'Hardware design and firmware implementation',         topics: ['Spec definition', 'Hardware design', 'Firmware', 'Testing'] },
      { week: 12, phase: 'Capstone',   title: 'Interview Preparation',       subtitle: 'Code optimization, power profiling and mock Q&A',    topics: ['Code optimization', 'Power profiling', 'Top Q&A', 'Certificate'] },
    ],
  },
  {
    id: 'vlsi',
    title: 'VLSI Design',
    shortTitle: 'VLSI',
    icon: Layers,
    tagline: 'Design digital chips with Verilog HDL — from logic gates to complex processors',
    difficulty: 'advanced' as const,
    duration: '12 Weeks',
    hoursPerWeek: '12–15 hrs/wk',
    rating: 4.9,
    students: '120+',
    jobSalary: '₹8–20 LPA',
    hotBadge: '💎 Highest CTC',
    mentor: { name: 'Arjun Kumar', role: 'VLSI Engineer', company: 'Intel', exp: '12 yrs exp' },
    prerequisites: ['Digital electronics', 'Logic design', 'Basic HDL knowledge'],
    learningOutcomes: [
      'Design digital circuits using Verilog HDL',
      'Perform RTL simulation and synthesis',
      'Understand CMOS technology and VLSI design flow',
      'Create complex sequential and combinational circuits',
      'Implement designs on FPGA and analyze timing reports',
    ],
    skillsGained: ['Verilog HDL', 'CMOS Design', 'RTL Synthesis', 'Timing Analysis', 'FPGA', 'Simulation'],
    tools: ['ModelSim', 'Xilinx Vivado', 'Quartus Prime', 'Cadence Virtuoso', 'Synopsys DC'],
    careerPaths: ['VLSI Engineer', 'ASIC Design Engineer', 'RTL Designer', 'Verification Engineer'],
    topRecruiters: ['Intel', 'Qualcomm', 'MediaTek', 'Samsung Semiconductor', 'Broadcom'],
    interviewTopics: ['RTL Coding', 'FSM Design', 'Setup / Hold Timing', 'CMOS Inverter', 'Synthesis Constraints'],
    projectExamples: [
      { name: '4-bit ALU Design', desc: 'Arithmetic Logic Unit coded in Verilog', level: 'Mid' },
      { name: '8-bit RISC Processor', desc: 'Custom RISC core design and simulation', level: 'Advanced' },
      { name: 'SRAM Memory Controller', desc: 'Full memory controller design', level: 'Advanced' },
      { name: 'UART Controller IP', desc: 'Serial communication IP block', level: 'Mid' },
    ],
    certification: 'EduPulseX VLSI Design Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'VLSI & Design Flow',           subtitle: 'Abstraction levels, ASIC vs FPGA and CAD tools',     topics: ['VLSI history', 'Design abstraction', 'ASIC vs FPGA', 'CAD tools intro'] },
      { week: 2,  phase: 'Foundation', title: 'CMOS Basics',                  subtitle: 'CMOS inverter, NAND / NOR and propagation delay',    topics: ['CMOS inverter', 'NAND / NOR gates', 'Static CMOS', 'Propagation delay'] },
      { week: 3,  phase: 'Foundation', title: 'Logic Gates & Boolean Algebra', subtitle: 'SOP, Karnaugh maps and logic minimization',          topics: ['Sum of products', 'Karnaugh maps', 'Logic minimization', 'Gate equivalence'] },
      { week: 4,  phase: 'Core',       title: 'Combinational Circuits',       subtitle: 'MUX, encoders, adders and comparators',              topics: ['Multiplexers', 'Encoders / Decoders', 'Adder circuits', 'Comparators'] },
      { week: 5,  phase: 'Core',       title: 'Sequential Circuits',          subtitle: 'Flip-flops, registers and counters',                 topics: ['SR / D / JK FF', 'Registers', 'Counters', 'Shift registers'] },
      { week: 6,  phase: 'Core',       title: 'Verilog HDL Basics',           subtitle: 'Modules, data types, assign and always blocks',      topics: ['Modules', 'Data types', 'assign', 'always block'] },
      { week: 7,  phase: 'Core',       title: 'Verilog Modeling Styles',      subtitle: 'Gate-level, dataflow, behavioral and structural',    topics: ['Gate-level', 'Dataflow', 'Behavioral', 'Structural'] },
      { week: 8,  phase: 'Advanced',   title: 'Simulation & Testbenches',     subtitle: 'ModelSim, waveforms and test vectors',               topics: ['Testbench writing', 'Waveform analysis', 'Test vectors', 'Verification basics'] },
      { week: 9,  phase: 'Advanced',   title: 'RTL Synthesis',                subtitle: 'Synthesis flow, SDC constraints and netlist',        topics: ['Synthesis flow', 'Area / Power / Timing', 'SDC constraints', 'Netlist analysis'] },
      { week: 10, phase: 'Advanced',   title: 'FPGA Implementation',          subtitle: 'Vivado flow, bitstream generation and timing reports', topics: ['Vivado flow', 'Bitstream gen', 'Timing reports', 'Optimization'] },
      { week: 11, phase: 'Capstone',   title: 'Capstone Project',             subtitle: 'Design, simulate and synthesize an ALU or Processor', topics: ['Specification', 'RTL design', 'Simulation', 'Synthesis'] },
      { week: 12, phase: 'Capstone',   title: 'Interview Preparation',        subtitle: 'RTL coding tests, conceptual Q&A and resume',        topics: ['RTL coding tests', 'Conceptual Q&A', 'Resume guidance', 'Certificate'] },
    ],
  },
  {
    id: 'autocad',
    title: 'AutoCAD 2D Design',
    shortTitle: 'AUTOCAD',
    icon: PenTool,
    tagline: 'Create professional 2D drawings for civil, electrical and mechanical engineering',
    difficulty: 'beginner' as const,
    duration: '12 Weeks',
    hoursPerWeek: '8–10 hrs/wk',
    rating: 4.5,
    students: '410+',
    jobSalary: '₹3–7 LPA',
    hotBadge: '📐 Core Skill',
    mentor: { name: 'Meera Pillai', role: 'CAD Manager', company: 'L&T', exp: '8 yrs exp' },
    prerequisites: ['Basic computer skills', 'Understanding of technical drawings'],
    learningOutcomes: [
      'Create professional 2D technical drawings confidently',
      'Master the AutoCAD interface and all drawing tools',
      'Design electrical layouts and mechanical assemblies',
      'Apply proper dimensioning, annotations and standards',
      'Export and plot drawings for professional use',
    ],
    skillsGained: ['AutoCAD 2D', 'Technical Drawing', 'Dimensioning', 'Layer Management', 'Blocks & Attributes'],
    tools: ['AutoCAD 2024', 'AutoCAD LT', 'DWG TrueView', 'PDF Plotter'],
    careerPaths: ['CAD Designer', 'Draftsman', 'Design Engineer', 'CAD Operator'],
    topRecruiters: ['L&T', 'Tata Projects', 'Shapoorji Pallonji', 'NTPC', 'ONGC'],
    interviewTopics: ['AutoCAD Commands', 'Layer Management', 'Dimensioning Standards', 'Block Usage', 'Plotting Setup'],
    projectExamples: [
      { name: 'Building Floor Plan', desc: 'Complete architectural 2D drawing set', level: 'Mid' },
      { name: 'Electrical Single-Line Diagram', desc: 'Panel layout with symbol library', level: 'Beginner' },
      { name: 'Mechanical Assembly Drawing', desc: 'Part drawings with bill of materials', level: 'Mid' },
      { name: 'Civil Site Plan', desc: 'Full site drawing with dimensions', level: 'Advanced' },
    ],
    certification: 'EduPulseX AutoCAD Certificate',
    weeks: [
      { week: 1,  phase: 'Foundation', title: 'AutoCAD Interface',           subtitle: 'Workspace, ribbons and coordinate system',           topics: ['Ribbons & menus', 'Workspace setup', 'Coordinate system', 'Navigation'] },
      { week: 2,  phase: 'Foundation', title: 'Drawing Tools',               subtitle: 'Line, circle, arc, polygon and ellipse',             topics: ['Line command', 'Circle / Arc', 'Polygon', 'Ellipse'] },
      { week: 3,  phase: 'Foundation', title: 'Modify Tools',                subtitle: 'Move, copy, trim, extend, mirror and array',         topics: ['Move & copy', 'Trim / Extend', 'Mirror', 'Array'] },
      { week: 4,  phase: 'Core',       title: 'Layers & Properties',         subtitle: 'Layer management, line types and colors',            topics: ['Layer creation', 'Line types', 'Freeze / Lock', 'Layer states'] },
      { week: 5,  phase: 'Core',       title: 'Blocks & Attributes',         subtitle: 'Creating, inserting and managing blocks',            topics: ['Block creation', 'Insert block', 'Dynamic blocks', 'Attributes'] },
      { week: 6,  phase: 'Core',       title: 'Dimensioning',                subtitle: 'Linear, angular dimensions and tolerances',          topics: ['Linear dim', 'Angular dim', 'Tolerances', 'Dim styles'] },
      { week: 7,  phase: 'Advanced',   title: 'Text & Annotations',          subtitle: 'Text styles, multiline text and leaders',            topics: ['Text styles', 'Multiline text', 'Leaders', 'Tables'] },
      { week: 8,  phase: 'Advanced',   title: 'Electrical Layout Drawing',   subtitle: 'Single-line diagrams and panel layouts',             topics: ['Single-line diagrams', 'Symbol library', 'Panel layout', 'Conduit routing'] },
      { week: 9,  phase: 'Advanced',   title: 'Mechanical Drawing Standards', subtitle: 'ISO standards, section views and assembly',         topics: ['ISO standards', 'Title blocks', 'Section views', 'Assembly drawings'] },
      { week: 10, phase: 'Advanced',   title: 'Plotting & Paper Space',      subtitle: 'Layouts, viewports, plot styles and PDF export',     topics: ['Layouts', 'Viewports', 'Plot styles', 'PDF export'] },
      { week: 11, phase: 'Capstone',   title: 'Capstone Drawing Project',    subtitle: 'Full drawing set with annotations and layers',       topics: ['Drawing set', 'Full annotations', 'Layer setup', 'Plotting'] },
      { week: 12, phase: 'Capstone',   title: 'Standards & Certification Prep', subtitle: 'Industry best practices and final exam prep',     topics: ['Drawing standards', 'Common mistakes', 'Industry tips', 'Certificate'] },
    ],
  },
];

/* ─────────────────────── component ─────────────────────── */
export function RoadmapSection() {
  const [expandedCourse, setExpandedCourse] = useState<string | null>('java');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [courseTab, setCourseTab] = useState<Record<string, CourseTab>>({});

  const toggleCourse = (id: string) => setExpandedCourse(p => (p === id ? null : id));
  const getTab = (id: string): CourseTab => courseTab[id] || 'curriculum';
  const setTab = (id: string, tab: CourseTab) => setCourseTab(p => ({ ...p, [id]: tab }));

  const filtered = courses.filter(c => {
    const q = searchQuery.toLowerCase();
    return (
      (filterDifficulty === 'all' || c.difficulty === filterDifficulty) &&
      (!q || c.title.toLowerCase().includes(q) ||
       c.shortTitle.toLowerCase().includes(q) ||
       c.skillsGained.some(s => s.toLowerCase().includes(q)))
    );
  });

  const getDiff = (d: string) => {
    if (d === 'beginner')     return { cls: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', dot: 'bg-emerald-400', label: 'Beginner' };
    if (d === 'intermediate') return { cls: 'text-amber-400 bg-amber-500/10 border-amber-500/30',       dot: 'bg-amber-400',  label: 'Intermediate' };
    return                           { cls: 'text-red-400 bg-red-500/10 border-red-500/30',             dot: 'bg-red-400',    label: 'Advanced' };
  };

  const TABS: { id: CourseTab; label: string; icon: React.ElementType }[] = [
    { id: 'curriculum', label: 'Curriculum',    icon: CalendarDays },
    { id: 'projects',   label: 'Projects',      icon: Package },
    { id: 'career',     label: 'Career',        icon: Briefcase },
    { id: 'tools',      label: 'Tools & Certs', icon: Wrench },
  ];

  /* ────────── render ────────── */
  return (
    <section className="py-20 bg-page-bg theme-transition relative overflow-hidden">

      {/* ── background decoration ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e3a5f06_1px,transparent_1px),linear-gradient(to_bottom,#1e3a5f06_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ════════ HEADER ════════ */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600/10 border border-blue-500/30 text-blue-400 rounded-full text-sm mb-6">
            <Map className="w-4 h-4 shrink-0" />
            <span>Structured 12-Week Learning Roadmaps</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-heading mb-5 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Master Your Tech Stack
          </h2>
          <p className="text-base text-text-muted max-w-2xl mx-auto leading-7">
            Expert-designed, week-by-week roadmaps with live projects, mentor support,
            and placement preparation — from beginner to job-ready in just 12 weeks.
          </p>
        </motion.div>

        {/* ════════ STATS ════════ */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {([
            { icon: BookOpen, value: '8',       label: 'Courses',       sub: 'Structured roadmaps' },
            { icon: Users,    value: '1,000+',  label: 'Learners',      sub: 'Actively enrolled' },
            { icon: Star,     value: '4.8 / 5', label: 'Avg Rating',    sub: 'From all students' },
            { icon: Trophy,   value: '850+',    label: 'Certificates',  sub: 'Issued to date' },
          ] as const).map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }} viewport={{ once: true }} whileHover={{ y: -4 }}
              className="bg-card-bg border border-card-border rounded-2xl p-5 text-center hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 transition-all cursor-default">
              <div className="w-10 h-10 bg-blue-600/15 rounded-xl flex items-center justify-center mx-auto mb-3">
                <s.icon className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-xl text-heading bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-1">{s.value}</div>
              <div className="text-sm text-text-secondary">{s.label}</div>
              <div className="text-xs text-slate-600 mt-0.5">{s.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* ════════ PHASE JOURNEY STRIP ════════ */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-card-bg border border-card-border rounded-2xl p-6 mb-10">
          <p className="text-center text-sm text-text-muted mb-6 flex items-center justify-center gap-2">
            <GitBranch className="w-4 h-4 text-blue-400 shrink-0" />
            Every course follows the same structured 4-phase learning journey
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {([
              { label: 'Foundation', weeks: 'Weeks 1 – 3',  desc: 'Core concepts, setup and fundamentals' },
              { label: 'Core',       weeks: 'Weeks 4 – 7',  desc: 'Deep dive into key skills and topics' },
              { label: 'Advanced',   weeks: 'Weeks 8 – 10', desc: 'Industry-level tools and techniques' },
              { label: 'Capstone',   weeks: 'Weeks 11 – 12', desc: 'Real project and placement preparation' },
            ] as const).map((ph, i) => {
              const cfg = PHASE_CONFIG[ph.label];
              return (
                <div key={i} className="relative">
                  <div className={`rounded-xl p-4 border h-full ${cfg.bg} ${cfg.border}`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${cfg.gradient} flex items-center justify-center text-heading text-xs shrink-0`}>
                        {i + 1}
                      </div>
                      <span className={`text-sm ${cfg.text}`}>{ph.label}</span>
                    </div>
                    <div className="text-xs text-text-muted mb-1.5">{ph.weeks}</div>
                    <div className="text-xs text-text-muted leading-relaxed">{ph.desc}</div>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:flex absolute top-1/2 -right-3 z-10 -translate-y-1/2">
                      <ChevronRight className="w-5 h-5 text-slate-600" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ════════ SEARCH + FILTER ════════ */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted shrink-0" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by course name or skill  (e.g. Python, VLSI, Selenium)…"
              className="w-full pl-11 pr-4 py-3 bg-surface border border-surface-border rounded-xl text-text-secondary placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-surface text-sm transition-all" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'all',          label: 'All Levels',   on: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-heading shadow-lg' },
              { id: 'beginner',     label: 'Beginner',     on: 'bg-emerald-600 text-heading shadow-lg' },
              { id: 'intermediate', label: 'Intermediate', on: 'bg-amber-600 text-heading shadow-lg' },
              { id: 'advanced',     label: 'Advanced',     on: 'bg-red-600 text-heading shadow-lg' },
            ].map(f => (
              <button key={f.id} onClick={() => setFilterDifficulty(f.id)}
                className={`px-4 py-3 rounded-xl text-sm transition-all whitespace-nowrap ${
                  filterDifficulty === f.id ? f.on : 'bg-surface text-text-secondary border border-surface-border hover:border-blue-500/50 hover:text-heading'
                }`}>
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ════════ COURSE CARDS ════════ */}
        <AnimatePresence mode="wait">
          <motion.div key={filterDifficulty + searchQuery} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {filtered.length === 0 ? (
              <div className="col-span-4 py-20 text-center">
                <Search className="w-12 h-12 mx-auto mb-4 text-slate-700" />
                <p className="text-base text-text-muted">No courses match your search.</p>
                <button onClick={() => { setSearchQuery(''); setFilterDifficulty('all'); }}
                  className="mt-3 text-sm text-blue-400 hover:underline">Clear filters</button>
              </div>
            ) : filtered.map((course, idx) => {
              const diff = getDiff(course.difficulty);
              const isOpen = expandedCourse === course.id;
              const activeTab = getTab(course.id);

              return (
                <motion.div key={course.id} layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, layout: { duration: 0.3 } }} viewport={{ once: true }}
                  className={isOpen ? 'sm:col-span-2 lg:col-span-4' : ''}>
                  <div onClick={() => toggleCourse(course.id)}
                    className={`h-full flex flex-col bg-card-bg border rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/15 ${
                      isOpen ? 'border-blue-500/60 shadow-2xl shadow-blue-500/20' : 'border-card-border hover:border-blue-500/40'
                    }`}>

                    {/* ── CARD HEADER (gradient) ── */}
                    <div className="relative bg-gradient-to-br from-blue-700 to-cyan-500 overflow-hidden shrink-0">
                      {/* hot badge — full row at top */}
                      <div className="px-4 pt-4 pb-0">
                        <span className="inline-block text-xs px-3 py-1 bg-black/35 backdrop-blur-sm text-heading rounded-full border border-white/20">
                          {course.hotBadge}
                        </span>
                      </div>

                      {/* icon + title block */}
                      <div className="px-4 pt-3 pb-0">
                        <div className="flex items-start gap-3">
                          <div className="p-2.5 bg-white/15 backdrop-blur-sm rounded-xl shrink-0 mt-0.5">
                            <course.icon className="w-6 h-6 text-heading" />
                          </div>
                          <div>
                            <h3 className="text-base text-heading leading-snug">{course.title}</h3>
                            <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full border mt-2 ${diff.cls}`}>
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${diff.dot}`} />
                              {diff.label}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* tagline */}
                      <div className="px-4 pt-3 pb-0">
                        <p className="text-xs text-heading/70 leading-relaxed line-clamp-2">{course.tagline}</p>
                      </div>

                      {/* duration + salary row */}
                      <div className="grid grid-cols-2 gap-2 px-4 pt-3 pb-4">
                        <div className="bg-white/10 rounded-lg px-3 py-2 text-center">
                          <div className="text-heading text-xs">{course.duration}</div>
                          <div className="text-heading/55 text-xs mt-0.5">Duration</div>
                        </div>
                        <div className="bg-white/10 rounded-lg px-3 py-2 text-center">
                          <div className="text-heading text-xs">{course.jobSalary}</div>
                          <div className="text-heading/55 text-xs mt-0.5">Avg Salary</div>
                        </div>
                      </div>
                    </div>

                    {/* ── CARD BODY (dark) ── */}
                    <div className="flex flex-col flex-1 p-4">

                      {/* ── Rating row ── */}
                      <div className="flex items-center gap-1.5 mb-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
                        <span className="text-sm text-amber-400">{course.rating}</span>
                        <span className="text-sm text-text-muted">({course.students} students)</span>
                      </div>

                      {/* ── Hours per week ── */}
                      <div className="flex items-center gap-1.5 mb-4">
                        <Clock className="w-3.5 h-3.5 text-text-muted shrink-0" />
                        <span className="text-xs text-text-muted">{course.hoursPerWeek}</span>
                      </div>

                      {/* ── divider ── */}
                      <div className="border-t border-card-border mb-4" />

                      {/* ── Skills ── */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {course.skillsGained.slice(0, 3).map((s, si) => (
                          <span key={si} className="text-xs px-2.5 py-1 bg-blue-600/15 text-blue-300 rounded-full border border-blue-500/20">
                            {s}
                          </span>
                        ))}
                        {course.skillsGained.length > 3 && (
                          <span className="text-xs px-2.5 py-1 bg-surface text-text-muted rounded-full border border-surface-border">
                            +{course.skillsGained.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* ── divider ── */}
                      <div className="border-t border-card-border mb-4" />

                      {/* ── Mentor ── */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-heading text-sm shrink-0">
                          {course.mentor.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm text-heading truncate">{course.mentor.name}</div>
                          <div className="text-xs text-text-muted truncate">{course.mentor.role} · {course.mentor.company}</div>
                        </div>
                      </div>

                      {/* ── View button ── */}
                      <button className={`mt-auto w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-all ${
                        isOpen
                          ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                          : 'bg-surface text-text-muted border border-surface-border hover:border-blue-500/40 hover:text-heading hover:bg-surface'
                      }`}>
                        {isOpen
                          ? <><ChevronUp className="w-4 h-4" /> Hide Roadmap</>
                          : <><ChevronDown className="w-4 h-4" /> View Full Roadmap</>}
                      </button>
                    </div>

                    {/* Inline Expanded Panel */}
                    <AnimatePresence>
                      {isOpen && (
              <motion.div initial={{ opacity: 0, height: 0, marginTop: 0 }} animate={{ opacity: 1, height: "auto", marginTop: 24 }} exit={{ opacity: 0, height: 0, marginTop: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden w-full">
                <div className="bg-card-bg backdrop-blur-sm border border-blue-500/35 rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/25">

                  {/* ── panel header ── */}
                  <div className="relative px-8 pt-8 pb-7 bg-gradient-to-br from-blue-700 to-cyan-500 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="relative z-10 flex items-start justify-between gap-6">
                      <div className="flex items-start gap-5 min-w-0">
                        <div className="p-3.5 bg-white/15 backdrop-blur-sm rounded-xl shrink-0">
                          <course.icon className="w-10 h-10 text-heading" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-heading/60 text-xs mb-2">{course.hotBadge}</p>
                          <h3 className="text-xl sm:text-2xl text-heading leading-tight mb-3">
                            {course.title} — Full 12-Week Roadmap
                          </h3>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="flex items-center gap-1.5 text-sm text-heading/80">
                              <Clock className="w-3.5 h-3.5 shrink-0" />{course.duration}
                            </span>
                            <span className="flex items-center gap-1.5 text-sm text-heading/80">
                              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300 shrink-0" />{course.rating} rating
                            </span>
                            <span className="flex items-center gap-1.5 text-sm text-heading/80">
                              <Users className="w-3.5 h-3.5 shrink-0" />{course.students} enrolled
                            </span>
                            <span className={`text-xs px-2.5 py-1 rounded-full border ${diff.cls}`}>{diff.label}</span>
                          </div>
                        </div>
                      </div>
                      <button onClick={() => setExpandedCourse(null)}
                        className="p-2.5 bg-white/10 hover:bg-white/25 rounded-xl transition-colors shrink-0" aria-label="Close panel">
                        <X className="w-4 h-4 text-heading" />
                      </button>
                    </div>

                  </div>

                  {/* ── quick info bar ── */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-card-border">
                    {([
                      { icon: Clock,         label: 'Duration',     value: course.duration },
                      { icon: Flame,         label: 'Weekly Hours', value: course.hoursPerWeek },
                      { icon: TrendingUp,    label: 'Avg Salary',   value: course.jobSalary },
                      { icon: GraduationCap, label: 'Certificate',  value: 'Included Free' },
                    ] as const).map((item, i) => (
                      <div key={i} className={`flex items-center gap-3 px-5 py-4 ${
                        i % 2 === 0 ? 'border-r border-card-border' : ''
                      } ${i < 2 ? 'border-b sm:border-b-0' : ''} ${
                        i === 0 ? '' : i === 1 ? 'sm:border-r border-card-border' : i === 2 ? 'sm:border-r border-card-border' : ''
                      }`}>
                        <div className="p-2.5 bg-blue-600/15 rounded-xl shrink-0">
                          <item.icon className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                          <div className="text-xs text-text-muted mb-0.5">{item.label}</div>
                          <div className="text-sm text-heading">{item.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* ── tab navigation ── */}
                  <div className="flex border-b border-card-border bg-slate-950/50">
                    {TABS.map(tab => (
                      <button key={tab.id} onClick={() => setTab(course.id, tab.id)}
                        className={`flex-1 py-4 px-4 text-sm flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                          activeTab === tab.id
                            ? 'text-blue-400 border-b-2 border-blue-500 bg-blue-500/5'
                            : 'text-text-muted hover:text-text-secondary hover:bg-surface/30'
                        }`}>
                        <tab.icon className="w-4 h-4 shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* ── tab content ── */}
                  <div className="p-7 sm:p-9">

                    {/* ══ CURRICULUM TAB ══ */}
                    {activeTab === 'curriculum' && (
                      <div className="space-y-8">

                        {/* outcomes + prerequisites */}
                        <div className="grid sm:grid-cols-2 gap-6">
                          {/* what you'll learn */}
                          <div className="bg-surface rounded-2xl p-6 border border-surface-border">
                            <h4 className="text-base text-heading mb-5 flex items-center gap-2.5">
                              <div className="p-1.5 bg-blue-600/20 rounded-lg">
                                <CheckCircle className="w-4 h-4 text-blue-400" />
                              </div>
                              What You Will Learn
                            </h4>
                            <ul className="space-y-3">
                              {course.learningOutcomes.map((o, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                  <span className="text-sm text-text-secondary leading-relaxed">{o}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* prerequisites + skills */}
                          <div className="bg-surface rounded-2xl p-6 border border-surface-border">
                            <h4 className="text-base text-heading mb-5 flex items-center gap-2.5">
                              <div className="p-1.5 bg-blue-600/20 rounded-lg">
                                <BookOpen className="w-4 h-4 text-blue-400" />
                              </div>
                              Prerequisites
                            </h4>
                            <ul className="space-y-3">
                              {course.prerequisites.map((p, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                                  <span className="text-sm text-text-secondary leading-relaxed">{p}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-5 pt-5 border-t border-surface-border">
                              <p className="text-xs text-text-muted mb-3">Skills you will gain</p>
                              <div className="flex flex-wrap gap-2">
                                {course.skillsGained.map((s, i) => (
                                  <span key={i} className="text-xs px-3 py-1.5 bg-blue-600/15 text-blue-300 rounded-full border border-blue-500/25">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* weekly curriculum */}
                        <div>
                          <h4 className="text-base text-heading flex items-center gap-2.5 mb-6">
                            <div className="p-1.5 bg-blue-600/20 rounded-lg">
                              <CalendarDays className="w-4 h-4 text-blue-400" />
                            </div>
                            Week-by-Week Curriculum
                          </h4>

                          <div className="space-y-7">
                            {PHASES.map(phase => {
                              const pw = course.weeks.filter(w => w.phase === phase);
                              if (!pw.length) return null;
                              const cfg = PHASE_CONFIG[phase];
                              return (
                                <div key={phase}>
                                  {/* phase label */}
                                  <div className={`inline-flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full border mb-4 ${cfg.bg} ${cfg.border} ${cfg.text}`}>
                                    <span className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />
                                    {phase} Phase
                                  </div>

                                  {/* week items */}
                                  <div className="pl-6 border-l-2 border-card-border space-y-3">
                                    {pw.map((week, wi) => (
                                      <motion.div key={week.week}
                                        initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: wi * 0.04 }}
                                        className="relative rounded-xl border border-surface-border bg-surface p-4 hover:border-blue-500/40 hover:bg-surface transition-all">
                                        {/* connector dot */}
                                        <div className="absolute -left-[22px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 bg-surface border-slate-600" />

                                        <div className="flex items-start gap-4">
                                          {/* week badge */}
                                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-xs text-heading shrink-0">
                                            W{week.week}
                                          </div>

                                          {/* week text */}
                                          <div className="flex-1 min-w-0">
                                            <p className="text-sm text-heading leading-snug mb-1">
                                              {week.title}
                                            </p>
                                            <p className="text-xs text-text-muted leading-relaxed mb-2">
                                              {week.subtitle}
                                            </p>
                                            <div className="flex flex-wrap gap-1.5">
                                              {week.topics.map((t, ti) => (
                                                <span key={ti} className="text-xs px-2.5 py-1 bg-slate-700/70 text-text-muted rounded-lg border border-slate-600/50">
                                                  {t}
                                                </span>
                                              ))}
                                            </div>
                                          </div>
                                        </div>
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ══ PROJECTS TAB ══ */}
                    {activeTab === 'projects' && (
                      <div className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-5">
                          {course.projectExamples.map((proj, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className="bg-surface border border-surface-border/70 rounded-2xl p-5 hover:border-blue-500/50 transition-all">
                              <div className="flex items-start justify-between mb-4">
                                <div className="p-2.5 bg-blue-600/20 rounded-xl">
                                  <Package className="w-5 h-5 text-blue-400" />
                                </div>
                                <span className={`text-xs px-3 py-1 rounded-full border ${
                                  proj.level === 'Beginner' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25'
                                  : proj.level === 'Mid'     ? 'text-amber-400  bg-amber-500/10  border-amber-500/25'
                                  : 'text-red-400 bg-red-500/10 border-red-500/25'
                                }`}>{proj.level}</span>
                              </div>
                              <h5 className="text-sm text-heading mb-2 leading-snug">{proj.name}</h5>
                              <p className="text-xs text-text-muted leading-relaxed">{proj.desc}</p>
                            </motion.div>
                          ))}
                        </div>

                        <div className="bg-blue-600/8 border border-blue-500/25 rounded-2xl p-6">
                          <h4 className="text-sm text-heading mb-4 flex items-center gap-2.5">
                            <div className="p-1.5 bg-amber-500/15 rounded-lg">
                              <Lightbulb className="w-4 h-4 text-amber-400" />
                            </div>
                            Key Interview Topics for This Course
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {course.interviewTopics.map((t, i) => (
                              <span key={i} className="text-sm px-3.5 py-1.5 bg-blue-600/15 text-blue-300 rounded-lg border border-blue-500/25">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ══ CAREER TAB ══ */}
                    {activeTab === 'career' && (
                      <div className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="bg-surface rounded-2xl p-6 border border-surface-border">
                            <h4 className="text-base text-heading mb-5 flex items-center gap-2.5">
                              <div className="p-1.5 bg-blue-600/20 rounded-lg">
                                <Briefcase className="w-4 h-4 text-blue-400" />
                              </div>
                              Career Paths After This Course
                            </h4>
                            <div className="space-y-2.5">
                              {course.careerPaths.map((c, i) => (
                                <div key={i} className="flex items-center gap-3 bg-blue-600/8 border border-blue-500/20 rounded-xl px-4 py-3">
                                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                  <span className="text-sm text-text-secondary">{c}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="bg-surface rounded-2xl p-6 border border-surface-border">
                            <h4 className="text-base text-heading mb-5 flex items-center gap-2.5">
                              <div className="p-1.5 bg-blue-600/20 rounded-lg">
                                <Building2 className="w-4 h-4 text-blue-400" />
                              </div>
                              Top Recruiting Companies
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {course.topRecruiters.map((r, i) => (
                                <span key={i} className="text-sm px-4 py-2 bg-slate-700/60 text-text-secondary rounded-xl border border-slate-600/60">
                                  {r}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* mentor card */}
                        <div className="bg-surface rounded-2xl p-6 border border-surface-border">
                          <h4 className="text-base text-heading mb-5 flex items-center gap-2.5">
                            <div className="p-1.5 bg-blue-600/20 rounded-lg">
                              <Users className="w-4 h-4 text-blue-400" />
                            </div>
                            Your Course Mentor
                          </h4>
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-heading text-xl shrink-0">
                              {course.mentor.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-base text-heading mb-1">{course.mentor.name}</div>
                              <div className="text-sm text-text-muted">{course.mentor.role} at {course.mentor.company}</div>
                              <div className="text-xs text-blue-400 mt-1">{course.mentor.exp} of industry experience</div>
                            </div>
                            <button className="shrink-0 px-4 py-2.5 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-xl text-sm hover:bg-blue-600/30 transition-all flex items-center gap-2">
                              <MessageSquare className="w-3.5 h-3.5" /> Connect
                            </button>
                          </div>
                        </div>

                        {/* salary CTA */}
                        <div className="bg-gradient-to-r from-blue-600/10 to-cyan-500/10 border border-blue-500/25 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div>
                            <p className="text-xs text-text-muted mb-2">Average salary after completing this course</p>
                            <p className="text-3xl text-heading bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{course.jobSalary}</p>
                          </div>
                          <button className="px-7 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-heading rounded-xl text-sm hover:shadow-xl hover:shadow-blue-500/25 transition-all hover:scale-105 flex items-center gap-2">
                            <Rocket className="w-4 h-4" /> Enroll Now — Free to Start
                          </button>
                        </div>
                      </div>
                    )}

                    {/* ══ TOOLS & CERTS TAB ══ */}
                    {activeTab === 'tools' && (
                      <div className="space-y-6">
                        <div className="bg-surface rounded-2xl p-6 border border-surface-border">
                          <h4 className="text-base text-heading mb-5 flex items-center gap-2.5">
                            <div className="p-1.5 bg-blue-600/20 rounded-lg">
                              <Wrench className="w-4 h-4 text-blue-400" />
                            </div>
                            Tools & Technologies Covered
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {course.tools.map((tool, i) => (
                              <div key={i} className="flex items-center gap-3 bg-slate-700/50 rounded-xl px-4 py-3 border border-slate-600/50 hover:border-blue-500/40 transition-all">
                                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shrink-0" />
                                <span className="text-sm text-text-secondary">{tool}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-surface rounded-2xl p-6 border border-surface-border">
                          <h4 className="text-base text-heading mb-5 flex items-center gap-2.5">
                            <div className="p-1.5 bg-blue-600/20 rounded-lg">
                              <Target className="w-4 h-4 text-blue-400" />
                            </div>
                            Skills You Will Gain
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {course.skillsGained.map((s, i) => (
                              <span key={i} className="text-sm px-4 py-2 bg-blue-600/15 text-blue-300 rounded-full border border-blue-500/25">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="bg-gradient-to-br from-slate-800/60 to-blue-900/20 rounded-2xl p-7 border border-blue-500/25">
                          <div className="flex items-start gap-5">
                            <div className="p-3.5 bg-blue-600/20 rounded-2xl shrink-0">
                              <Award className="w-8 h-8 text-blue-400" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-base text-heading mb-2">Certificate Awarded on Completion</h4>
                              <p className="text-sm text-text-secondary mb-5 leading-relaxed">{course.certification}</p>
                              <div className="flex flex-wrap gap-3">
                                <button className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-heading rounded-xl text-sm flex items-center gap-2 hover:shadow-lg transition-all">
                                  <FileText className="w-3.5 h-3.5" /> View Sample Certificate
                                </button>
                                <button className="px-5 py-2.5 bg-slate-700/60 border border-slate-600 text-text-secondary rounded-xl text-sm flex items-center gap-2 hover:border-blue-500/40 hover:text-heading transition-all">
                                  <Download className="w-3.5 h-3.5" /> Download Syllabus
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ── panel footer ── */}
                  <div className="flex flex-wrap gap-3 px-7 sm:px-9 pb-8 pt-5 border-t border-card-border">
                    <button className="flex-1 min-w-[160px] py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-heading rounded-xl text-sm hover:shadow-xl hover:shadow-blue-500/25 transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
                      <PlayCircle className="w-4 h-4" /> Enroll in This Course
                    </button>
                    <button className="px-6 py-4 bg-surface border border-surface-border text-text-secondary rounded-xl text-sm hover:border-blue-500/40 hover:text-heading transition-all flex items-center gap-2">
                      <Download className="w-4 h-4" /> Download Syllabus
                    </button>
                    <button className="px-6 py-4 bg-surface border border-surface-border text-text-secondary rounded-xl text-sm hover:border-blue-500/40 hover:text-heading transition-all flex items-center gap-2">
                      <Play className="w-4 h-4" /> Preview for Free
                    </button>
                  </div>

                </div>
              </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* ════════ BOTTOM CTA ════════ */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-900/25 to-cyan-900/15 rounded-2xl border border-blue-500/30 p-10 sm:p-12 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600/10 border border-blue-500/25 text-blue-400 rounded-full text-xs mb-6">
            <Rocket className="w-3.5 h-3.5 shrink-0" />
            Most students start with Python
          </div>
          <h3 className="text-3xl text-heading mb-4">Not Sure Where to Start?</h3>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto leading-relaxed">
            Python is our highest-rated course with 650+ enrolled students. Perfect for absolute
            beginners — covers data analysis, automation and real-world project work.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => setExpandedCourse('python')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-heading rounded-xl text-sm hover:shadow-2xl hover:shadow-blue-500/40 transition-all hover:scale-105 flex items-center gap-2">
              <PlayCircle className="w-5 h-5" /> Start Python Course
            </button>
            <button className="px-8 py-4 bg-surface border border-surface-border text-text-secondary rounded-xl text-sm hover:border-blue-500/50 hover:text-heading transition-all flex items-center gap-2">
              <BookOpen className="w-5 h-5" /> Explore All Courses
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
