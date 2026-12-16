
import { queryOptions } from "@tanstack/react-query";

import {
  fetchProducts,
  fetchProduct,
  fetchCategories,
  searchProducts,
} from "../api/products";

import { productKeys } from "./queryKeys";

export const productListOptions = (filters = {}) =>
  queryOptions({
    queryKey: productKeys.list(filters),
    queryFn: ({ signal }) =>
      fetchProducts({ ...filters, signal }),
    staleTime: 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

export const productDetailOptions = (id) =>
  queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: ({ signal }) => fetchProduct(id, { signal }),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    enabled: Boolean(id),
  });

export const categoryOptions = () =>
  queryOptions({
    queryKey: productKeys.categories(),
    queryFn: ({ signal }) => fetchCategories({ signal }),
    staleTime: 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
  });

export const productSearchOptions = (query) =>
  queryOptions({
    queryKey: productKeys.search(query),
    queryFn: () => searchProducts(query),
    staleTime: 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: Boolean(query?.trim()),
  });
