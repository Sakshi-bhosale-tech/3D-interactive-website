import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="absolute inset-0 z-20 flex items-center">
      <div className="max-w-2xl ml-20">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="tracking-[8px] text-cyan-400 uppercase"
        >
          IIT Bombay Techfest
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-7xl font-black mt-5 leading-none text-white"
        >
          Beyond
          <br />
          Reality
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-gray-300 text-xl leading-9"
        >
          Explore Artificial Intelligence,
          Robotics, Space Technology and
          Future Innovation.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-8 py-4 rounded-full bg-cyan-500 text-black font-bold"
        >
          Explore Experience →
        </motion.button>
      </div>
    </section>
  );
}