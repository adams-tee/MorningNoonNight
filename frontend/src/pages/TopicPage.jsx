import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { getTopicDetails } from "../services/bibleApi";

export default function TopicPage() {
  const { topic } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTopic() {
      setLoading(true);
      setError("");
      setData(null);

      try {
        const result = await getTopicDetails(topic);
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTopic();
  }, [topic]);

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">

      <Link to="/" className="flex items-center gap-2">
        <ArrowLeft size={20} />
        All topics
      </Link>

      <section className="my-8 rounded-3xl
                          bg-[#354c3b] p-10 text-white">

        <p className="text-xs tracking-widest">
          EXPLORE GOD'S WORD
        </p>

        <h1 className="mt-4 font-serif text-5xl capitalize">
          {topic}
        </h1>

      </section>

      {loading && <p>Loading scripture...</p>}

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      {data && (
        <pre className="overflow-auto rounded-2xl
                        bg-white p-6 text-sm whitespace-pre-wrap">

          {JSON.stringify(data, null, 2)}

        </pre>
      )}

    </main>
  );
}