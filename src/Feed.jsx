import Post from "./Post";
import Stories from "./Stories";

function Feed() {
  return (
    <div className="feed-stack">
      <Stories />
      <Post />
    </div>
  );
}

export default Feed;
