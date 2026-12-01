import { useGetProductByIdQuery } from "../app/service/dummyData"

const SpecificProduct = () => {

    const { data, error, isLoading } = useGetProductByIdQuery(1);

    if (error) {
        return <h1>Error...</h1>
    }

    if (isLoading) {
        return <h1>Loading..</h1>

    }
    return (
        <div>
            <h1>{data?.brand}</h1>
            <h3>{data?.category}</h3>
            <h4>{data?.description}</h4>
        </div>
    )
}

export default SpecificProduct