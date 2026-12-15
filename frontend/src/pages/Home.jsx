import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Search, BookOpen } from "lucide-react";

import { getTopics } from "../services/bibleApi";
import TopicCard from "../components/TopicCard";

export default function Home() {

  const [topics, setTopics] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

useEffect(() => {
  async function loadTopics() {
    try {
      const data = await getTopics();

      console.log("API response:", data);

      const topicList = data.data;

      if (!Array.isArray(topicList)) {
        throw new Error("Unexpected API response");
      }

      setTopics(topicList);

    } catch (err) {
      console.error("API Error:", err);
      setError(err.message);

    } finally {
      setLoading(false);
    }
  }

  loadTopics();
}, []);

  const filteredTopics = topics.filter((topic) =>
    typeof topic === "string" &&
    topic.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">

      {/* Header */}

      <header className="flex items-center gap-3">
        <BookOpen size={28} />

        <h1 className="font-serif text-3xl">
          Abide.
        </h1>
      </header>

      {/* Hero Section */}

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="my-12 rounded-3xl bg-[#354c3b]
                   px-8 py-16 text-[#f8f5ed]"
      >
        <p className="mb-4 text-xs tracking-widest">
          YOUR JOURNEY WITH GOD
        </p>

        <h2 className="font-serif text-5xl">
          Grow closer to God.
        </h2>

        <p className="mt-5 max-w-lg text-lg opacity-80">
          Discover His Word, strengthen your faith,
          and find guidance for every season of life.
        </p>
      </motion.section>

      {/* Topics Section */}

      <h2 className="mb-6 font-serif text-3xl">
        What is on your heart?
      </h2>

      {/* Search Bar */}

      <div className="mb-8 flex items-center gap-3
                      rounded-2xl border border-[#d4dbce]
                      bg-white p-4">

        <Search size={20} />

        <input
          type="text"
          placeholder="Search biblical topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent outline-none"
        />

      </div>

      {/* Loading State */}

      {loading && (
        <p>Loading biblical topics...</p>
      )}

      {/* Error State */}

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      {/* Topic Count */}

      {!loading && !error && (
        <p className="mb-5 text-sm opacity-70">
          {filteredTopics.length} topics available
        </p>
      )}

      {/* Topic Cards */}

      <div className="grid grid-cols-2 gap-4
                      md:grid-cols-3 lg:grid-cols-4">

        {filteredTopics.map((topic) => (
          <TopicCard
            key={topic}
            topic={topic}
          />
        ))}

      </div>

      {!loading && !error && filteredTopics.length === 0 && (
        <p>No matching topics found.</p>
      )}

    </main>
  );
}