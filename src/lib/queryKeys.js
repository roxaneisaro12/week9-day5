
export const productKeys = {
  all: ["products"],

  lists: () => [...productKeys.all, "list"],

  list: (filters) => [...productKeys.lists(), filters],

  details: () => [...productKeys.all, "detail"],

  detail: (id) => [...productKeys.details(), id],

  categories: () => [...productKeys.all, "categories"],

  search: (query) => [...productKeys.all, "search", query],
};

export const orderKeys = {
  all: ["orders"],
  status: () => [...orderKeys.all, "status"],
};
