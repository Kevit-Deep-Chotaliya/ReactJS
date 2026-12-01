import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const productsApi = createApi({
    reducerPath: "products",

    baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
    endpoints: (builder) => ({

        //Get all Products (Reading)

        getAllProducts: builder.query({
            query: () => "/products",  // RTK create a hook like `use${GetAllProducts}Query`
        }),

        // Get Specific product by id

        getProductById: builder.query({
            query: (id) => `/products/${id}`  //RTK create a hook like `use${GetProductById}Query`
        }),

        // Add a new product

        addNewProduct: builder.mutation({
            query: (newProduct) => ({
                url: `/products/add`,
                method: "POST",
                headers: { "Content-Type": "Application/json" },
                body: newProduct
            })
        }),

        //Update an existing product

        updateProduct: builder.mutation({
            query: ({ id, updatedProduct }) => ({
                url: `/products/${id}`,
                method: "PUT",
                headers: { "Content-Type": "Application/json" },
                body: updatedProduct
            })
        }),

        //delete a product

        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE"
            })
        })
    })
})

export const { useGetAllProductsQuery, useGetProductByIdQuery, useAddNewProductMutation, useUpdateProductMutation, useDeleteProductMutation } = productsApi



