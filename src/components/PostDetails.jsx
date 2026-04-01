import { useEffect, useState } from "react";

function PostDetails({ selectedPost }) {
    const [comments, setComments] = useState([]);
    const [commentsLoading, setCommentsLoading] = useState(false);

    useEffect(() => {
        if (!selectedPost) {
            setComments([]);
            return;
        }

        async function fetchComments() {
            try {
                setCommentsLoading(true);

                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${selectedPost.id}/comments`
                );
                const data = await response.json();
                setComments(data);
            } catch (error) {
                console.log("Error fetching comments:", error);
            } finally {
                setCommentsLoading(false);
            }
        }

        fetchComments();
    }, [selectedPost]);

    if (!selectedPost) {
        return (
            <div className="card shadow-sm border-0 rounded-4 h-100">
                <div className="card-body p-4 d-flex align-items-center justify-content-center">
                    <p className="text-muted mb-0">
                        Select a post from the list to view its details.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4">
                <span className="badge bg-primary mb-3">Post #{selectedPost.id}</span>
                <h3 className="mb-3 text-capitalize">{selectedPost.title}</h3>
                <p className="text-muted">{selectedPost.body}</p>

                <hr className="my-4" />

                <h5 className="mb-3">Comments</h5>

                {commentsLoading ? (
                    <p className="text-muted mb-0">Loading comments...</p>
                ) : (
                    <div className="list-group comments-scroll">
                        {comments.map((comment) => (
                            <div key={comment.id} className="list-group-item">
                                <h6 className="mb-1">{comment.name}</h6>
                                <p className="mb-1 text-primary small">{comment.email}</p>
                                <p className="mb-0 text-muted small">{comment.body}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default PostDetails;