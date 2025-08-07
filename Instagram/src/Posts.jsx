import React, { useState, useEffect } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [visibleComments, setVisibleComments] = useState({});
  const [likedPosts, setLikedPosts] = useState({});

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error fetching posts:", error));
  }, []);

  const toggleComments = (postId) => {
    setVisibleComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const handleLike = (postId) => {
    const alreadyLiked = likedPosts[postId];

    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !alreadyLiked,
    }));

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: post.likes + (alreadyLiked ? -1 : 1),
            }
          : post
      )
    );
  };


  return (
    <div className="d-flex justify-content-center">
      {posts.length > 0 ? (
        <div>
          {posts.map((post) => (
            <div className="my-3 border p-3 rounded" key={post.id}>
              {/* Post Header */}
              <div className="d-flex align-items-center mb-2">
                <img
                  className="dp rounded-circle me-2"
                  src={post.userImage}
                  alt="Profilepic"
                  style={{ width: "40px", height: "40px" }}
                />
                <h5 className="mb-0">{post.username}</h5>
              </div>

              {/* Post Image */}
              <img
                className="post img-fluid mb-2"
                src={post.postImage}
                alt="post"
              />

              {/* Icons */}
              <div className="mb-2">
                <i
                  className={`bi bi-suit-heart me-3 fs-5 ${
                    likedPosts[post.id] ? "text-danger" : ""
                  }`}
                  role="button"
                  onClick={() => handleLike(post.id)}
                ></i>

                <i
                  className="bi bi-chat-heart me-3 fs-5"
                  role="button"
                  onClick={() => toggleComments(post.id)}
                ></i>

                <i className="bi bi-send fs-5" role="button"></i>
              </div>

              {/* Likes & Caption */}
              <div>
                <b>{post.likes} Likes</b>
                <p className="mb-1">{post.caption}</p>
              </div>

              {/* Comments Section */}
              {visibleComments[post.id] && (
                <div className="bg-light p-2 rounded">
                  <h6 className="text-muted">Comments</h6>
                  {post.comments.length > 0 ? (
                    post.comments.map((comment, idx) => (
                      <div key={idx} className="mb-1">
                        <b>{comment.username}</b>: {comment.text}{" "}
                        <span className="text-muted small">
                          ({comment.time})
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted">No comments yet.</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}

export default Posts;
