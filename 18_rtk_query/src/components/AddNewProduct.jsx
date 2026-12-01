import { useAddNewProductMutation } from "../app/service/dummyData"

const AddNewProduct = () => {

    const [addNewProduct, { data, isError, isLoading }] = useAddNewProductMutation();

    if (isError) {
        return <h1>Error...</h1>
    }

    if (isLoading) {
        return <h1>Loading...</h1>
    }

    console.log(data);

    const handleAddProduct = async () => {
        try {
            const newProductData = {
                id: 1,
                title: "Musical night",
                description: "singers will be perform tonight"
            };

            await addNewProduct(newProductData);

        } catch (err) {
            console.error("Error while adding new data", err);
        }
    }


    return (

        <div>
            <h1>{data?.id}</h1>
            <h2>{data?.title}</h2>
            <h5>{data?.description}</h5>

            <button onClick={handleAddProduct} disabled={isLoading}>Add New Proudct</button>
        </div>
    )
}

export default AddNewProduct