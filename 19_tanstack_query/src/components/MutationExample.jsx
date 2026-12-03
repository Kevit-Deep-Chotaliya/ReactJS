import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

async function createPost(newPost) {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(newPost),
        headers: { "Content-Type": "Application/json; charset=UTF-8" }
    });
    return res.json();
}
const MutationExample = () => {

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [PostID, setPostID] = useState("");

    const { mutate,
        data: newPost,
        isPending,
        isError,
        error,
        isSuccess,
    } = useMutation({ mutationFn: createPost })

    return (
        <div className="section">
            <h2>Mutations</h2>
            <p>Mutations are used to create, update or delete</p>

            <input
                placeholder="Post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}

            />
            <textarea
                placeholder="Post body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
            />
            <input
                placeholder="Post ID"
                type="PostID"
                value={PostID}
                onChange={(e) => setPostID(e.target.value)}
            />

            <button onClick={() => mutate({ title, body, PostID, userId: 1 })}>Create Post</button>

            {isPending && <h2>Creating a Post...</h2>}

            {isError && <p>Something went wrong: {error.message}</p>}

            {isSuccess && <h5>Post created successfully!!</h5>}

            {newPost && (
                <div className="card">
                    <h4>{newPost.title}</h4>
                    <p>{newPost.body}</p>
                    <h4>{newPost.PostID}</h4>
                </div>
            )}
        </div>
    )
}

export default MutationExample