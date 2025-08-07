import React from 'react'
import { useState, useEffect } from "react"
import axios from "axios"

function Suggestions() {
    const [profile, setProfiles] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [followers,setFollowers]=useState([])
    useEffect(() => {
        fetch("http://localhost:3000/suggestions").then(response => response.json()).
            then(data => setSuggestions(data))
            .catch((err) => console.log(err.message));
            fetch("http://localhost:3000/profile")
              .then((response) => response.json())
              .then((data) => setProfiles(data))
              .catch((err) => console.log(err.message));
    }, [])
  const handlefollow = async (id, username) => {
    fetch("http://localhost:3000/suggestions")
      .then((response) => response.json())
      .then(data => setFollowers(data))
      .catch((err) => console.log(err.message));
    if (followers.id!=id) {
      axios
        .post("http://localhost:3000/followers", { id: id, username: username })
        .then(() => alert("followed"))
       .catch((err) => console.log(err.message));
        
    }
  };
    
  return (
    <div>
      <div className="suggesstions w-75 m-4 mb-1">
        {profile ? (
          <div className=" d-flex">
            <img
              className=" dp rounded-circle"
              src={profile.userImage}
              alt=""
            />
            <h5>{profile.username}</h5>
            <small className="ms-auto text-primary">Switch</small>
          </div>
        ) : (
          <div>Loading</div>
        )}

        <div className="d-flex">
          <p>Suggestions</p>
          <b className="ms-auto">See All</b>
        </div>
        {suggestions && (
          <div className="d-flex flex-column ">
            {suggestions.map((profiles) => (
              <div  key={profiles.id}>
                <div className=" suggestions d-flex ">
                  <img
                    className=" dp rounded-circle"
                    src={profiles.userImage}
                    alt=""
                  />
                  <h5 className="mx-2">{profiles.username}</h5>
                  <a className="text-primary ms-auto " onClick={() => handlefollow(profiles.id , profiles.username)}>Follow</a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Suggestions