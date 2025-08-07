import React from 'react'
import { useParams ,Link ,useNavigate} from "react-router-dom"
import {useState, useEffect} from "react"

function ViewStory() {
  const { id,tot } = useParams();
    const [story, setStory] = useState(null);
    const navigate = useNavigate();
  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Story not found");
        }
        return response.json();
      })
      .then((data) => setStory(data))
      .catch((error) => console.log(error.message));
  }, [id]); // <-- important
    if (id > tot || id <= 0) {
        navigate('/')
        
    }

  return (
    <div>
      {story ? (
        <div className="d-flex justify-content-center align-items-center">
          <Link to={`http://localhost:5173/story/${Number(id) - 1}/${tot}`}>
            <i className="bi bi-arrow-left-circle"></i>
          </Link>
          <img className="vh-100 " src={story.Image} alt="stry" />
          <Link to={`http://localhost:5173/story/${Number(id) + 1}/${tot}`}>
            <i className="bi bi-arrow-right-circle"></i>
          </Link>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default ViewStory;