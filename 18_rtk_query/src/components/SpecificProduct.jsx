import { useGetProductByIdQuery } from "../app/service/dummyData"

const SpecificProduct = () => {

    const { data, isError, isLoading } = useGetProductByIdQuery(id);

    if (isError) {
        return <h1>Error...</h1>
    }

    if (isLoading) {
        return <h1>Loading..</h1>
        
    }
    return (
        <div>SpecificProduct</div>
    )
}

export default SpecificProduct