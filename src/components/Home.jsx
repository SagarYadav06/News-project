import { useState } from "react";
import Layout from "./Layout";
import NewsCard from "./NewsCard";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    "politics",
    "sports",
    "technology",
    "business",
    "entertainment",
    "health",
    "education",
    "world",
  ];

  return (
    <Layout>
      <section className="bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">
          Stay Updated with Latest News
        </h1>
        <p className="text-blue-100 max-w-2xl">
          Get breaking news, top stories, and updates from around the world —
          all in one place.
        </p>
      </section>

      {/* Categories */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Top Categories</h2>

        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <span
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full shadow-sm cursor-pointer transition
                ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                }`}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* News */}
      <section>
        <h2 className="text-xl font-semibold mb-6">
          {selectedCategory === "all"
            ? "Latest News"
            : `${selectedCategory} News`}
        </h2>

        <NewsCard category={selectedCategory} />
      </section>
    </Layout>
  );
};

export default Home;
