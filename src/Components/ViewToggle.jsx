import React from "react";
import "../Styles/ViewToggle.css";

const ViewToggle = ({setView,view}) => {

  return (
    <div className="toggle-box">
      <h3>View Toggle</h3>
      <div className="toggle-buttons">
        <button
          className={view === "list" ? "active" : ""}
          onClick={() => setView("list")}
        >
          📃
        </button>

        <button
          className={view === "grid" ? "active" : ""}
          onClick={() => setView("grid")}
        >
          📋
        </button>
      </div>
    </div>
  );
};

export default ViewToggle;
