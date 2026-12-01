import { useUpdateProductMutation } from '../app/service/dummyData'

const UpdateProduct = ({ productId }) => {

    const [updateProduct, { data, error, isLoading }] = useUpdateProductMutation();

    if (error) {
        <h1>{error}</h1>
    }

    if (isLoading) {
        <h1>Loading...</h1>
    }

    const handleUpdate = async () => {
        try {
            const updatedProductData = {
                title: "Updated new title is comming soon...",
                description: "New party date would be announced soon..."
            };

            await updateProduct({
                id: productId,
                updatedProduct: updatedProductData
            });
        } catch (err) {
            console.error("error when update the data", err);
        }
    }

    return (
        <div>
            <h1>{data?.title}</h1>
            <h3>{data?.description}</h3>
            <button onClick={handleUpdate} disabled={isLoading}>Update Product</button>
        </div>
    )
}

export default UpdateProduct