import AIScene from "../../scenes/AIScene";
import { motion } from "framer-motion";
export default function AISection() {
  return (
    <motion.section
  id="ai-section"
  className="min-h-screen flex items-center justify-center text-white px-10"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
      <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="text-6xl font-bold mb-8">
            Artificial Intelligence
          </h2>

          <p className="text-xl text-gray-300 leading-9">
            Experience the next generation of AI innovation at Techfest.
            Explore autonomous systems, machine learning, intelligent
            assistants, computer vision and cutting-edge research shaping
            tomorrow's world.
          </p>

          <button className="mt-10 px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition">
            Explore AI
          </button>
        </div>

        <div className="h-[550px]">
  <AIScene />
</div>

      </div>
    </motion.section>
  );
}