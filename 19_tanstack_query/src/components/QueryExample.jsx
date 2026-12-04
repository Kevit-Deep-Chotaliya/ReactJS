import { useEffect } from "react";
import { useState } from "react"
import "../index.css"

const QueryExample = () => {

    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchPosts() {

            try {
                const res = await fetch(
                    "https://jsonplaceholder.typicode.com/posts?_limit=15"
                );
                if (!res.ok) {
                    throw new Error("Network response was not ok.")
                }
                const data = await res.json();
                setPosts(data)
                
            } catch (err) {
                setError(err);
            } finally {
                setIsLoading(false);
            }

        }
        fetchPosts();
    }, [])
    return (
        <div className="section">
            <h2>1. Intro and Setup</h2>
            <p>This is our first query without tanstack query</p>

            {isLoading && <p>Loading...</p>}
            {error && <p>Something went wrong...</p>}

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