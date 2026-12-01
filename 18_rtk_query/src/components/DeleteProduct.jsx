import { useDeleteProductMutation } from '../app/service/dummyData'

const DeleteProduct = ({ productId }) => {

    const [deleteProduct, { data, error, isLoading }] = useDeleteProductMutation();

    if (error) {
        <h1>{error}</h1>
    }

    if (isLoading) {
        <h1>Loading...</h1>
    }

    const handleDelete = async () => {
        try {
            await deleteProduct(productId)

        } catch (err) {
            console.error("Error while deleting data", err);
        }
    }

    return (
        <div>
            <h1>{data?.title ? `${data.title} is successfully deleted` : ""}</h1>
            <button onClick={handleDelete} disabled={isLoading}>Delete Product</button>
        </div>
    )
}

export default DeleteProduct