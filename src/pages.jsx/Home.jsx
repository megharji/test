import React, { useEffect,useState } from "react";
import ViewToggle from "../Components/ViewToggle";
import CardList from "../Components/CardList";
import Pagination from "../Components/Pagination";
import Feedback from "../Components/Feedback";
import "../Styles/home.css";
import { getPostData } from "../store/Api/postApi";
import { useDispatch, useSelector } from "react-redux";

const Home = () => {
  const { postData } = useSelector((state) => state.posts);
  const [view, setView] = useState("list");
 

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPostData());
  }, [dispatch]);

  return (
    <div className="container">

    <div className="app-container">
      <div className="sidebar">
        <div className="greeting">
          <img src="/download.jpg" alt="reader" />
          <div className="greeting-heading">
            <h3>Hi Reader </h3>
            <h4>Here's your News!</h4>
          </div>
        </div>

        <ViewToggle 
          view={view}
          setView={setView}
        />
        <Feedback />
      </div>

      <div  className="content">
        <CardList 
          view={view}
          postData={postData}
        />
        
      
      </div>
    </div>
    </div>

  );
};

export default Home;
