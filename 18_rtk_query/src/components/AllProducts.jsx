import { useGetAllProductsQuery } from "../app/service/dummyData"

const AllProducts = () => {

    const { data, isError, isLoading } = useGetAllProductsQuery();

    if (isError) {
        return <h1>Error...</h1>
    }

    if (isLoading) {
        return <h1>Loading..</h1>
    }

    console.log(data)

    return (

        <div className="container">
            {data?.products.map((p) => (
                <div className="sub-container" key={p.id}>
                    <h1>{p.title}</h1>
                    <p>{p.description}</p>
                    <h3>{p.category}</h3>
                    <img className="image" src={p.thumbnail} alt={p.title} />
                </div>
            ))}
        </div>

    )

}

export default AllProducts