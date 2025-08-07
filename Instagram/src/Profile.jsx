import React from 'react'
import axios from "axios"
import {useState ,useEffect} from "react"

function Profile() {
    const [profile, setProfile] = useState(null);
    const [followers, setFollowers] = useState([]);
    const [unfollow, setUnfollow] = useState(0)
    useEffect(() => {
        axios.get("http://localhost:3000/profile")
            .then((data => setProfile(data.data))).catch(err => console.log(err.message))
        
        
        axios
            .get("http://localhost:3000/followers")
            .then((data) => setFollowers(data.data))
            .catch((err) => console.log(err.message));
    }, [unfollow])
    function handlechange(e) {
        setProfile(prev => ({
            ...prev, [e.target.name]: e.target.value
        }))
    }
    const handleUpdate = async () => {
        axios.put("http://localhost:3000/profile", profile)
            .then(console.log("updated")).catch(err => console.log(err.message))
    }

    const handleunfollow = async (id) => {
        axios.delete(`http://localhost:3000/followers/${id}`).then(alert("unfollowed")).
            then(setUnfollow(!unfollow)).catch(err => err.message)
    }
    
  

    return (
      <div className="m-5">
        {profile ? (
          <div>
            <img
              className=" profile rounded circle"
              src={profile.userImage}
              alt="profile_pic"
            />
            <h5>{profile.username}</h5>
            <input
              type="text"
              value={profile.username}
              name="username"
              className=" input form-control w-25"
              onChange={handlechange}
            />
            <input
              type="text"
              value={profile.userImage}
              name="profile_pic"
              className="input form-control w-25"
              onChange={handlechange}
            />
            <button
              className="btn btn-primary mx-3"
              onClick={() => {
                handleUpdate();
              }}
            >
              Update
            </button>
          </div>
        ) : (
          <div>Loading..</div>
        )}
        <div className="following">
          <b>Following</b>
        </div>

        {followers.length ? (
          followers.map((follow) => (
            <div key={follow.id} className="d-flex w-25">
              <div className=" followname  "> {follow.username}</div>
              <button
                className="unfollowbtn btn btn-secondary ms-auto"
                onClick={() => handleunfollow(follow.id)}
              >
                Unfollow
              </button>
            </div>
          ))
        ) : (
          <div>Loading Follower</div>
        )}
      </div>
    );
}


export default Profile;