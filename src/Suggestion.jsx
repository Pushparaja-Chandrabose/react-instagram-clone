import { users } from "./data/socialData";

function Suggestion() {
  const suggestedUsers = users.slice(1);

  return (
    <section className="suggestion-card">
      <div className="profile-summary">
        <img src={users[0].profilePic} alt={users[0].username} />
        <div>
          <h2>{users[0].username}</h2>
          <p>Stay curious. Keep posting.</p>
        </div>
      </div>

      <div className="suggestion-header">
        <span>Suggestions for you</span>
        <button type="button">See all</button>
      </div>

      <div className="suggestion-list">
        {suggestedUsers.map((user) => (
          <article className="suggestion-item" key={user.id}>
            <div className="suggestion-user">
              <img src={user.profilePic} alt={user.username} />
              <div>
                <h3>{user.username}</h3>
                <p>Follows you</p>
              </div>
            </div>
            <button className="ghost-button" type="button">
              Follow
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Suggestion;
