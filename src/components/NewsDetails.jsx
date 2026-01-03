import React, { useEffect, useState } from "react";
import Layout from "./Layout";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "./Loader ";

const NewsDetails = () => {
  const { id } = useParams();

  const [news, setNews] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/news/${id}`);
        setNews(res.data.data);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchNews();
  }, [id]);

  if (!news) {
    return <Loader />
  }

  const handleback = () =>{
window.history.back()
  }
  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <button onClick={handleback} className="h-10 w-16 m-4 rounded-lg cursor-pointer bg-red-500 ">
          back
        </button>
        <div className="w-full h-72 md:h-96 rounded-2xl overflow-hidden mb-6">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <span className="inline-block mb-3 px-4 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-600">
            {news.category}
          </span>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            {news.title}
          </h1>

          <p className="text-sm text-gray-500 mb-6">
            By <span className="font-semibold">{news.author}</span>
          </p>

          <p className="text-gray-700 leading-relaxed">{news.description}</p>
        </div>
      </div>
    </Layout>
  );
};

export default NewsDetails;
