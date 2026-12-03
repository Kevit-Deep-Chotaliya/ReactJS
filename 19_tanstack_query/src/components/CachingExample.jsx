import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react";

function PostList() {
    const { data, isLoading, isFetching } = useQuery({
        queryKey: ["posts"],
        queryFn: async () => {
            const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=15");
            return res.json();
        },
        staleTime: 1000 * 8,
        gcTime: 1000 * 5,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true
        // refetchInterval: 1000 * 2
    })

    return (
        <div>
            {isLoading && <h2>Loading...</h2>}
            {isFetching && <p>Background fetching...</p>}

            {data && data.map((post) => (
                <div key={post.id} className="card">
                    <h2>{post.title}</h2>
                </div>
            ))}
        </div>
    )
};

const CachingExample = () => {

    const [show, setShow] = useState(true);
    const queryClient = useQueryClient();

    function invalidatePosts() {

        queryClient.invalidateQueries({
            queryKey: ["posts"]
        })
    }

    return (
        <div className="section">
            <h2>Caching</h2>
            <p>Toggle this component on and off to see that Tanstack query keeps data in cache.</p>

            <button onClick={invalidatePosts}>Invalidate query</button>

            <button onClick={() => setShow(!show)}>
                {show ? "Unmount component" : "Mount Component"}
            </button>

            {show && <PostList />}
        </div>
    )
}

export default CachingExample