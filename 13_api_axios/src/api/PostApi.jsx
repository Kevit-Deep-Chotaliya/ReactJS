import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        config.headers["Content-Type"] = "application/json";
        config.headers["X-Custom-Header"] = "react-axios-demo";
        config.headers["Channel-Name"] = "Final"
        return config;
    },
    
    (error) => Promise.reject(error)
);


api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error: ",error.response?.status,error.message);
        return Promise.reject(error);
    }
)

//GET method

export const getPost = () => {
    return api.get("/posts");
}

//DELETE Method

export const deletePost = (id) => {
    return api.delete(`/posts/${id}`);
}

//POST Method

export const addPost = (post) => {
    return api.post("/posts", post);
}

//PUT Method

export const updateData = (id, post) => {
    return api.put(`/posts/${id}`, post)
}







