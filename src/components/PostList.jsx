function PostList({ posts, loading, setSelectedPost, selectedPost }) {
    if (loading) {
        return (
            <div className="card shadow-sm border-0 rounded-4">
                <div className="card-body p-4">
                    <h3 className="mb-3">Posts List</h3>
                    <p className="text-muted mb-0">Loading posts...</p>
                </div>
            </div>
        );
    }

    if (posts.length === 0) {
        return (
            <div className="card shadow-sm border-0 rounded-4">
                <div className="card-body p-4">
                    <h3 className="mb-3">Posts List</h3>
                    <p className="text-muted mb-0">No posts found.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4">
                <h3 className="mb-3">Posts List</h3>

                <div className="list-group posts-scroll">
                    {posts.map((post) => (
                        <button
                            key={post.id}
                            type="button"
                            className={`list-group-item list-group-item-action text-start ${selectedPost?.id === post.id ? "active" : ""
                                }`}
                            onClick={() => setSelectedPost(post)}
                        >
                            <h6 className="mb-1">
                                #{post.id} {post.title}
                            </h6>
                            <p className="mb-0 small">
                                {post.body.substring(0, 60)}...
                            </p>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PostList;