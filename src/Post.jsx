import { useState } from "react";
import { posts, usersById } from "./data/socialData";

function Post() {
  const [likedPosts, setLikedPosts] = useState([]);

  const toggleLike = (postId) => {
    setLikedPosts((current) =>
      current.includes(postId)
        ? current.filter((id) => id !== postId)
        : [...current, postId],
    );
  };

  return (
    <div className="post-list">
      {posts.map((post) => {
        const user = usersById[post.userId];
        const isLiked = likedPosts.includes(post.id);
        const totalLikes = post.likes + (isLiked ? 1 : 0);

        return (
          <article className="post-card" key={post.id}>
            <div className="post-header">
              <div className="post-user">
                <img src={user.profilePic} alt={user.username} />
                <div>
                  <h3>{user.username}</h3>
                  <p>Suggested for you</p>
                </div>
              </div>

              <button className="ghost-button" type="button">
                Follow
              </button>
            </div>

            <div className="post-image">
              <img src={post.image} alt={`${user.username} post`} />
            </div>

            <div className="post-actions">
              <button
                className={`action-button${isLiked ? " is-liked" : ""}`}
                onClick={() => toggleLike(post.id)}
                type="button"
              >
                {isLiked ? "Liked" : "Like"}
              </button>
              <button className="action-button" type="button">
                Comment
              </button>
              <button className="action-button" type="button">
                Share
              </button>
              <button className="action-button action-button-save" type="button">
                Save
              </button>
            </div>

            <div className="post-meta">
              <p className="post-like-count">{totalLikes} likes</p>
              <p className="post-caption">
                <strong>{user.username}</strong> {post.caption}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default Post;
