import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 bg-dark pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
          AI-Powered Deepfake Detection
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10">
          We analyze visual physics, facial expressions, shadow patterns, and audio-lip movement to uncover synthetic media.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/scan"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 text-white font-medium hover:shadow-lg transition"
          >
            Start Verification
          </Link>
          <Link
            to="/how"
            className="px-8 py-3 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 transition"
          >
            Learn How It Works
          </Link>
        </div>
      </motion.div>
    </section>
  );
}