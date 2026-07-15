import { motion } from "framer-motion";

export default function EventSection() {
  const events = [
    {
      title: "RoboWars",
      description:
        "Battle autonomous robots in one of Techfest's most exciting competitions.",
    },
    {
      title: "Drone Racing",
      description:
        "Experience high-speed FPV drone racing with thrilling obstacle courses.",
    },
    {
      title: "AI Challenge",
      description:
        "Build intelligent solutions using AI, Machine Learning and Computer Vision.",
    },
    {
      title: "Hackathon",
      description:
        "Solve real-world engineering problems in a 24-hour coding competition.",
    },
    {
      title: "Innovation Expo",
      description:
        "Explore futuristic projects created by students, startups and researchers.",
    },
    {
      title: "Space Tech",
      description:
        "Discover rockets, satellites and the future of space exploration.",
    },
  ];

  return (
    <motion.section
         id="events-section"
      className="min-h-screen  text-white py-24 px-8"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-4">
          Techfest Events
        </h2>

        <p className="text-center text-gray-400 mb-16 text-lg">
          Experience innovation through competitions, workshops and exhibitions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-white/5 backdrop-blur-md border border-cyan-500/20 p-8"
            >
              <h3 className="text-2xl font-bold text-cyan-300 mb-4">
                {event.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}