import { motion } from "framer-motion";
export default function RoboticsSection() {
  return (
    <motion.section
  id="robotics-section"
  className="min-h-screen flex items-center justify-center text-white px-10"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <div className="h-[500px] flex items-center justify-center">
          <div className="w-72 h-72 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
            <span className="text-cyan-300 text-xl">
              Robotics 3D Scene
            </span>
          </div>
        </div>

        <div>
          <h2 className="text-6xl font-bold mb-6">
            Robotics Lab
          </h2>

          <p className="text-gray-300 text-xl leading-9">
            Explore autonomous robots, industrial automation,
            humanoids, drones and intelligent machines built by
            innovators from across the country.
          </p>

          <button className="mt-8 px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition">
            Discover Robotics
          </button>
        </div>

      </div>
    </motion.section>
  );
}