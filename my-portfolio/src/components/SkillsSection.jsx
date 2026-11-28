import { useState } from 'react';
import { FaReact, FaNodeJs, FaJava, FaPython, FaDocker, FaGitAlt, FaFigma, FaBrain, FaChartLine, FaEye, FaFileExcel } from 'react-icons/fa';
import {
  SiPostman,
  SiVite,
  SiFramer,
  SiJavascript,
  SiCplusplus,
  SiTailwindcss,
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiAndroidstudio,
  SiSpringboot,
  SiKotlin,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiKubernetes,
  SiJupyter,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import { IoHardwareChip, IoShieldCheckmark } from 'react-icons/io5';
import { motion } from 'framer-motion';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('development');

  const tabs = [
    { id: 'development', label: 'Development' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'soft', label: 'Soft Skills' },
    { id: 'interests', label: 'Interests' },
  ];

  const developmentSkills = [
    { name: "Python", icon: <FaPython className="text-blue-400" /> },
    { name: "Java / JUnit", icon: <FaJava className="text-red-500" /> },
    { name: "Spring Boot", icon: <SiSpringboot className="text-green-400" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
    { name: "C / C++", icon: <SiCplusplus className="text-blue-600" /> },
    { name: "Kotlin", icon: <SiKotlin className="text-purple-400" /> },
    { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Express.js", icon: <div className="text-gray-300 font-bold text-xs">EX</div> },
    { name: "RESTful APIs", icon: <TbApi className="text-green-400" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    { name: "Cloud Firestore", icon: <SiFirebase className="text-yellow-500" /> },
    { name: "Docker", icon: <FaDocker className="text-blue-400" /> },
    { name: "Kubernetes", icon: <SiKubernetes className="text-blue-500" /> },
    { name: "Git & GitHub", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
    { name: "JWT Authentication", icon: <IoShieldCheckmark className="text-green-500" /> },
    { name: "Vite", icon: <SiVite className="text-yellow-500" /> },
    { name: "CI/CD Pipelines", icon: <IoHardwareChip className="text-purple-400" /> },
    { name: "Android Studio", icon: <SiAndroidstudio className="text-green-500" /> },
    { name: "Figma", icon: <FaFigma className="text-purple-500" /> },
    { name: "Framer Motion", icon: <SiFramer className="text-blue-500" /> },
  ];

  const aiMlSkills = [
    { name: "Machine Learning", icon: <FaBrain className="text-pink-400" /> },
    { name: "Deep Learning", icon: <FaBrain className="text-purple-400" /> },
    { name: "Computer Vision", icon: <FaEye className="text-cyan-400" /> },
    { name: "Predictive Modelling", icon: <FaChartLine className="text-emerald-400" /> },
    { name: "Time Series Forecasting", icon: <FaChartLine className="text-sky-400" /> },
    { name: "TensorFlow", icon: <SiTensorflow className="text-orange-500" /> },
    { name: "Keras", icon: <SiKeras className="text-red-500" /> },
    { name: "Scikit-learn", icon: <SiScikitlearn className="text-amber-400" /> },
    { name: "XGBoost", icon: <div className="text-teal-300 font-bold text-xs">XGB</div> },
    { name: "Ultralytics", icon: <div className="text-indigo-300 font-bold text-xs">YOLO</div> },
    { name: "RF-DETR", icon: <div className="text-cyan-300 font-bold text-xs">DETR</div> },
    { name: "Jupyter Notebook", icon: <SiJupyter className="text-orange-400" /> },
    { name: "Excel VBA & MF360", icon: <FaFileExcel className="text-green-400" /> },
  ];

  const softSkills = [
    { name: "Leadership", icon: "👔" },
    { name: "Team Management", icon: "👥" },
    { name: "Communication", icon: "💬" },
    { name: "Teamwork", icon: "🤝" },
    { name: "Problem-solving", icon: "🔍" },
    { name: "Time Management", icon: "⏳" },
    { name: "Stress Management", icon: "🧘" },
    { name: "Adaptability", icon: "🌱" },
    { name: "Analytical Thinking", icon: "📈" },
    { name: "Fast Learning", icon: "🚀" },
    { name: "Self-Motivation", icon: "💪" },
    { name: "Critical Thinking", icon: "🧠" },
    { name: "Creative Thinking", icon: "🎨" },
    { name: "Emotional Intelligence", icon: "❤️" },
  ];

  const interests = [
    { name: "AI & Machine Learning", icon: "🤖" },
    { name: "Quantitative Finance", icon: "📊" },
    { name: "Computer Vision", icon: "👁️" },
    { name: "Full Stack Development", icon: "🛠️" },
    { name: "Backend & Microservices", icon: "🏗️" },
    { name: "Undergraduate Teaching", icon: "🎓" },
    { name: "Cloud Computing", icon: "☁️" },
    { name: "DevOps & CI/CD", icon: "🔄" },
    { name: "Android Development", icon: "📱" },
    { name: "UI/UX Design", icon: "🎨" },
    { name: "Open Source Contributions", icon: "📂" },
    { name: "Internet of Things", icon: "🌐" },
    { name: "Blockchain & FinTech", icon: "⛓️" },
  ];

  const getActiveSkills = () => {
    switch (activeTab) {
      case 'development': return developmentSkills;
      case 'ai': return aiMlSkills;
      case 'soft': return softSkills;
      case 'interests': return interests;
      default: return developmentSkills;
    }
  };

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center py-10 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-400 rounded-full filter blur-3xl animate-float-delay"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-teal-400 to-indigo-400 text-transparent bg-clip-text">
            My Skills & Expertise
            </span>
          </h2>
          
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          
          {/* Skills Content */}
          <div className="w-full lg:w-2/3">
            {/* Tab Navigation */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center mb-8"
            >
              <div className="inline-flex flex-wrap justify-center gap-1 bg-blue-900/30 backdrop-blur-md rounded-2xl sm:rounded-full p-1 border border-blue-500/20 shadow-lg">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeTab === tab.id 
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md' 
                        : 'text-blue-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
            
            {/* Skills Grid */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-4xl mx-auto "
            >
              {getActiveSkills().map((skill, index) => (
                <SkillBadge key={index} skill={skill.name} icon={skill.icon} />
              ))}
            </motion.div>
            
            {/* Description */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-10 max-w-2xl mx-auto text-center text-blue-200 bg-blue-900/30 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20"
            >
              <p>
                {activeTab === 'development' && "I build full-stack and backend systems using React, Spring Boot, Node.js, Express, MySQL, MongoDB, and Cloud Firestore—applying clean REST API architecture, RBAC, and containerized workflows with Docker and Kubernetes."}
                {activeTab === 'ai' && "I develop machine learning, deep learning, computer vision, and time-series forecasting models in Python using TensorFlow, Keras, Scikit-learn, XGBoost, Ultralytics, and RF-DETR—alongside quantitative financial analytics and Excel VBA automation."}
                {activeTab === 'soft' && "Beyond code, I bring strong analytical thinking, leadership, cross-functional collaboration, and clear communication—with native proficiency in Sinhala and professional working proficiency in English."}
                {activeTab === 'interests' && "Passionate about AI/ML research, quantitative finance, scalable software engineering, open-source contributions, and undergraduate teaching & practical laboratory instruction."}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBadge({ skill, icon }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg opacity-40 blur-sm group-hover:opacity-70 transition duration-300"></div>
      <div className="relative w-full h-full min-h-[100px] p-2 bg-blue-900/70 rounded-lg text-white font-medium cursor-default
                    border border-blue-500/20 backdrop-blur-sm
                    transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(56,182,255,0.3)] 
                    flex flex-col items-center justify-center gap-2">
        <div className="text-xl md:text-2xl flex-shrink-0">{icon}</div>
        <span className="text-xs md:text-sm text-center font-medium line-clamp-2">
          {skill}
        </span>
      </div>
    </motion.div>
  );
}