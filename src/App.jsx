import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import PostList from "./components/PostList";
import PostDetails from "./components/PostDetails";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        setPosts(data.slice(0, 10));
      } catch (error) {
        console.log("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-bg min-vh-100 py-5">
      <div className="container">
        <Header />

        <div className="row g-4">
          <div className="col-lg-5">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
            <PostList
              posts={filteredPosts}
              loading={loading}
              setSelectedPost={setSelectedPost}
              selectedPost={selectedPost}
            />
          </div>

          <div className="col-lg-7">
            <PostDetails selectedPost={selectedPost} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;