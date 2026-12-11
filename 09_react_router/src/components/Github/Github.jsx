import { useAsyncValue, useLoaderData } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Github() {

    const data = useLoaderData();
    const navigate = useNavigate();

    return (
        <div className='text-center m-4 p-4 bg-amber-200 text-amber-900 text-2xl'>
            Github Followers: {data.followers}
            <img className='mx-auto' src={data.avatar_url} alt='Github Profile Picture' width={300} />

            <button onClick={() => navigate(1) }>Go to Home</button>

        </div>
    )
}

export const githubData = async () => {
    const response = await fetch("http://api.github.com/users/Deep1704");
    return response.json();
}

export default Github