import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Loader from "./Loader ";


const NewsCard = ({ category }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:3000/api/news");
        setNews(res.data.data);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);


  const filteredNews =
    category === "all"
      ? news
      : news.filter((item) => item.category === category);

  if (loading) {
    return <Loader />;
  }

  if (filteredNews.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No news found for this category
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {filteredNews.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <Link to={`/news/details/${item._id}`}>
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover"
            />
          </Link>

          <div className="p-4">
            <p className="text-sm text-gray-500 mb-1">
              By <span className="font-semibold">{item.author}</span>
            </p>

            <h2 className="text-lg font-bold">{item.title}</h2>

            <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
              {item.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsCard;
