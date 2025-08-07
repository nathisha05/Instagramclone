import React from 'react' 
import { useState, useEffect } from "react"
import {useNavigate} from "react-router-dom"

function Stories() {
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();
  let tot = 0;
  useEffect(() => {
    fetch("http://localhost:3000/story")
      .then((response) => {
        if (!response.ok) {
          throw new Error("stories network error");
        }
        return response.json();
      })
      .then((data) => setStories(data))
      .catch((error) => console.log(error.message)); // typo fixed: meaasage → message
  }, []);
  return (
    <>
      <div className="story d-flex">
        <div className="d-none">{tot = stories.length}</div>
        {stories.length > 0 ? (
          stories.map((stry) => (
            <div
              key={stry.id}
              className="mx-2"
              onClick={() => {
                navigate(`/story/${stry.id}/${tot}`);
              }}
            >
              <div className="gradient-border">
                <img
                  src={stry.userImage}
                  alt=""
                  className="story-dp rounded-circle"
                />
              </div>

              <p className="text-truncate" style={{ width: "50px" }}>
                {stry.username}
              </p>
            </div>
          ))
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </>
  );
}

export default Stories;