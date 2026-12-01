import { useEffect } from "react";
import { useState } from "react"
import "../index.css"

const QueryExample = () => {

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        async function fetchPosts() {
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/posts?_limit=5"
            );
            const data = await res.json();
            setPosts(data)
        }
        fetchPosts();
    }, [])
    return (
        <div className="section">
            <h2>1. Intro and Setup</h2>
            <p>This is our first query without tanstack query</p>

            {posts.map((p) => (
                <div key={p.id} className="card">
                    <h2>{p.title}</h2>
                    <p>{p.body}</p>
                </div>
            ))}
        </div>
    )
}

export default QueryExample