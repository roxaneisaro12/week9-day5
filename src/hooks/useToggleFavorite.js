
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateProduct } from "../api/products";
import { productKeys } from "../lib/queryKeys";

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isFavorite }) =>
      updateProduct(id, { isFavorite }),

    onMutate: async ({ id, isFavorite }) => {
      await queryClient.cancelQueries({
        queryKey: productKeys.all,
      });

      const previousLists = queryClient.getQueriesData({
        queryKey: productKeys.lists(),
      });

      const previousDetail = queryClient.getQueryData(
        productKeys.detail(id)
      );

      queryClient.setQueriesData(
        { queryKey: productKeys.lists() },
        (oldData) => {
          if (!oldData?.products) return oldData;

          return {
            ...oldData,
            products: oldData.products.map((product) =>
              product.id === id
                ? { ...product, isFavorite }
                : product
            ),
          };
        }
      );

      queryClient.setQueryData(
        productKeys.detail(id),
        (oldProduct) =>
          oldProduct
            ? { ...oldProduct, isFavorite }
            : oldProduct
      );

      return { previousLists, previousDetail, id };
    },

    onError: (_error, _variables, context) => {
      context?.previousLists.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });

      if (context?.previousDetail) {
        queryClient.setQueryData(
          productKeys.detail(context.id),
          context.previousDetail
        );
      }
    },

    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: productKeys.detail(variables.id),
      });
    },
  });
}
