import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const productsApi = createApi({
    reducerPath: "products",

    baseQuery: fetchBaseQuery({baseUrl: "https://dummyjson.com"}),
    endpoints: (builder) => ({

        //Get all Products (Reading)

            getAllProducts: builder.query({
                query: () => "/products",  // RTK create a hook like `use${GetAllProducts}Query`
            }),

        // Get Specific product by id

            getProductById: builder.query({
                query: (id) => `/products/${id}`  //RTK create a hook like `use${GetProductById}Query`
            })
    })
})

export const { useGetAllProductsQuery, useGetProductByIdQuery } = productsApi



