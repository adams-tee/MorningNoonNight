import { motion } from "motion/react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function TopicCard({ topic }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.97 }}
    >
      <Link
        to={`/topics/${encodeURIComponent(topic)}`}
        className="block rounded-2xl bg-[#e2e8da]
                   p-6 transition-colors
                   hover:bg-[#d4dfcb]"
      >
        <BookOpen size={26} />

        <div className="mt-6 flex items-center justify-between">
          <h2 className="text-lg font-medium capitalize">
            {topic}
          </h2>

          <ArrowUpRight size={18} />
        </div>
      </Link>
    </motion.div>
  );
}