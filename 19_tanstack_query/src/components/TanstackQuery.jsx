import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function fetchPosts() {
    const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=15"
    );
    return res.json();
}

const TanstackQuery = () => {

    const [isLoadData, setIsLoadData] = useState(false);

    const { data: posts, isLoading, error, refetch } = useQuery({
        queryKey: ["posts"],
        queryFn: fetchPosts,
        enabled: isLoadData
    })

    return (
        <div className="section">
            <h2>1. Intro and Setup</h2>
            <p>This is our first query without tanstack query</p>

            {isLoading && <p>Loading...</p>}
            {error && <p>Something went wrong...</p>}

            <button onClick={() => setIsLoadData(true)}>Load Data</button>
            <button onClick={() => refetch(3)}>refetch</button>
            

            {posts && posts.map((p) => (
                <div key={p.id} className="card">
                    <h2>{p.title}</h2>
                    <p>{p.body}</p>
                </div>
            ))}
        </div>
    )
}

export default TanstackQuery