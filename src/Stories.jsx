import { stories, usersById } from "./data/socialData";

function formatStoryTime(timestamp) {
  const hoursAgo = Math.max(
    1,
    Math.round((Date.now() - new Date(timestamp).getTime()) / (1000 * 60 * 60)),
  );

  return `${hoursAgo}h`;
}

function Stories() {
  return (
    <section className="stories-card" aria-label="Stories">
      <div className="stories-header">
        <h2>Stories</h2>
        <button type="button">Watch all</button>
      </div>

      <div className="stories-row">
        {stories.map((story) => {
          const user = usersById[story.userId];

          return (
            <article className="story-item" key={story.id}>
              <div className="story-avatar-ring">
                <img src={story.image} alt={`${user.username} story`} />
              </div>
              <span className="story-name">{user.username}</span>
              <span className="story-time">{formatStoryTime(story.timestamp)}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Stories;
