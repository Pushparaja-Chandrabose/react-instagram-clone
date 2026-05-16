import Feed from "./Feed";
import Rightside from "./Rightside";
import Suggestion from "./Suggestion";

function Home() {
  return (
    <main className="app-shell">
      <aside className="sidebar-column">
        <Rightside />
      </aside>

      <section className="feed-column">
        <Feed />
      </section>

      <aside className="suggestion-column">
        <Suggestion />
      </aside>
    </main>
  );
}

export default Home;
