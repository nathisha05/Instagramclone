import React from 'react'
import Stories from "./Stories.jsx";
import Posts from "./Posts.jsx";

function Feed() {
    return (
      <>
        <div>
          <Stories />
        </div>
        <div>
          <Posts />
        </div>
      </>
    );
}

export default Feed;