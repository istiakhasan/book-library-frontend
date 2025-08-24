import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi"; 

export const productApi = baseApi.injectEndpoints({
  endpoints: (build) => ({

    getProducts: build.query({
      query: (data) => ({
        url: "/products",
        method: "GET",
        params:data
      }),
      providesTags: [tagTypes.products],
    }),
    getProductById: build.query({
      query: (data) => ({
        url: `/products/${data?.id}`,
        method: "GET"
      }),
      providesTags: [tagTypes.products],
    }),
  
  }),
});

export const {
 useGetProductsQuery,
 useGetProductByIdQuery
} = productApi;
