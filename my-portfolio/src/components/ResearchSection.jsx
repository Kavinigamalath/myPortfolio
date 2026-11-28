import { motion } from 'framer-motion';
import { FaAward, FaBrain, FaChartLine, FaFlask } from 'react-icons/fa';
import { FiCode } from 'react-icons/fi';

export default function ResearchSection() {
  const researchProjects = [
    {
      title: "OrchidCompanion: AI-Powered Educational Companion for Home Orchid Care",
      period: "2026",
      institution: "Final Year Undergraduate Group Research — SLIIT",
      role: "Research Contribution: Bloom Prediction Component",
      publication: "Research paper selected for publication at IEEE ICAC 2026 (Organized by SLIIT)",
      highlights: [
        "Developed the bloom prediction component using RF-DETR for orchid growth-stage detection and machine learning regression models to estimate flowering timelines using environmental data.",
        "Evaluated Gradient Boosting, Random Forest, XGBoost, and Extra Trees using hyperparameter tuning and GroupK-Fold cross-validation, achieving 89.60% of predictions within ±5 days on unseen test data."
      ],
      tech: ["Python", "Machine Learning", "Deep Learning", "Computer Vision", "RF-DETR", "Gradient Boosting", "XGBoost", "IoT"],
      icon: <FaBrain className="text-2xl text-teal-300" />
    },
    {
      title: "Portfolio Optimization on the Colombo Stock Exchange Using LSTM, CVaR and Transaction Costs",
      period: "2026",
      institution: "Final Year Undergraduate Research — University of Kelaniya",
      role: "Independent Research",
      publication: null,
      highlights: [
        "Independently conducted research integrating LSTM-based stock price forecasting with Conditional Value at Risk (CVaR) portfolio optimization and real CSE transaction costs.",
        "Developed and evaluated LSTM, GRU, SVR, and Linear Regression models using Python, applying hyperparameter tuning, cross-validation, and out-of-sample evaluation."
      ],
      tech: ["Python", "Machine Learning", "Deep Learning", "LSTM", "GRU", "SVR", "CVaR Optimization", "Predictive Analytics", "Time Series Forecasting"],
      icon: <FaChartLine className="text-2xl text-indigo-300" />
    }
  ];

  return (
    <section id="research" className="relative py-16 px-4 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-teal-500 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-indigo-500 rounded-full filter blur-3xl animate-float-delay"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-sm font-medium mb-4">
            <FaFlask />
            <span>Academic Research & Publications</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-teal-400 to-indigo-400 text-transparent bg-clip-text">
              Research Experience
            </span>
          </h2>
          <p className="text-sky-200 max-w-2xl mx-auto text-base md:text-lg">
            Applied research in Artificial Intelligence, Computer Vision, and Quantitative Financial Engineering
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {researchProjects.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-indigo-950/60 via-sky-900/30 to-teal-900/20 backdrop-blur-md
                        rounded-2xl p-6 md:p-7 border border-sky-500/30 hover:border-teal-400/50
                        shadow-lg hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300
                        flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="p-3 bg-sky-800/50 rounded-xl border border-sky-600/30 flex-shrink-0">
                  {item.icon}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-cyan-300 bg-slate-800/70 px-3 py-1 rounded-full border border-cyan-500/30">
                  {item.period}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-snug">
                {item.title}
              </h3>

              <p className="text-teal-300 text-sm font-medium mb-1">
                {item.institution}
              </p>
              <p className="text-sky-200/80 text-xs sm:text-sm italic mb-4">
                {item.role}
              </p>

              {item.publication && (
                <div className="mb-5 p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-start gap-3">
                  <FaAward className="text-amber-300 text-lg flex-shrink-0 mt-0.5" />
                  <p className="text-amber-200 text-sm font-medium leading-snug">
                    {item.publication}
                  </p>
                </div>
              )}

              <ul className="space-y-3 mb-6">
                {item.highlights.map((bullet, bulletIndex) => (
                  <li
                    key={bulletIndex}
                    className="text-sky-100/90 pl-4 relative text-sm leading-relaxed text-justify
                             before:content-[''] before:absolute before:left-0 before:top-2
                             before:w-2 before:h-2 before:bg-gradient-to-r before:from-teal-400 before:to-indigo-400
                             before:rounded-full"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4 border-t border-sky-800/50">
                <div className="flex items-center gap-2 text-sky-300 mb-3 text-xs sm:text-sm font-medium">
                  <FiCode className="opacity-80" />
                  <span>Technologies & Methods</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-sky-800/40 text-xs rounded-full border border-sky-700/50 text-sky-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
