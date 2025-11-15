import React, { useEffect, useState } from "react";
import "../Styles/CardList.css";

const CardList = ({ postData = [], view = "" }) => {
  const [data, setData] = useState(Array.isArray(postData) ? postData : []);

  useEffect(() => {
    setData(Array.isArray(postData) ? postData : []);
  }, [postData]);

  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil((data?.length ?? 0) / itemsPerPage);

  const startIndex = (page - 1) * itemsPerPage;
  const visiblePosts = (data ?? []).slice(startIndex, startIndex + itemsPerPage);

  const removeCard = (id) => {
    const updatedData = data.filter((x) => x.id !== id);
    setData(updatedData);

    const newTotalPages =
      Math.ceil((updatedData.length ?? 0) / itemsPerPage) || 1;

    if (page > newTotalPages) setPage(newTotalPages);
  };

  const formatDate = () => {
    const d = new Date();
    return (
      d.toLocaleString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "GMT",
      }) + " GMT"
    );
  };

  if (!data || data.length === 0) {
    return (
      <div className={`card-list-container ${view}`}>
        <p>No posts found.</p>
      </div>
    );
  }

  return (
    <div className={`card-list-container ${view}`}>
      {visiblePosts.map((post) => (
        <div key={post.id} className="card-item">
          <div className="card-left">
            <img src="/download.jpg" alt="reader" className="card-avatar" />
            <div>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <span className="card-date">{formatDate()}</span>
            </div>
          </div>

          <button
            aria-label="remove card"
            className="close-btn"
            onClick={() => removeCard(post.id)}
          >
            ❌
          </button>
        </div>
      ))}

      <div className="pagination-number-container">
        <button
          className="page-arrow"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          &laquo;
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
         className={`page-number ${page === i + 1 ? "active" : ""}`}

          >
            {i + 1}
          </button>
        ))}

        <button
          className="page-arrow"
          onClick={() =>
            setPage((p) => Math.min(p + 1, Math.max(totalPages, 1)))
          }
          disabled={page === totalPages || totalPages === 0}
        >
          &raquo;
        </button>
      </div>
    </div>
  );
};

export default CardList;