
import { useQuery } from "@tanstack/react-query";
import { orderKeys } from "../lib/queryKeys";

// Simulated order progress stored outside the component.
let statusStep = 0;

const orderStatuses = [
  "Order placed",
  "Processing",
  "Shipped",
  "Delivered",
];

async function fetchOrderStatus() {
  const status = orderStatuses[
    Math.min(statusStep, orderStatuses.length - 1)
  ];

  statusStep = Math.min(statusStep + 1, orderStatuses.length - 1);

  return {
    orderId: "ORD-1001",
    status,
    checkedAt: new Date().toLocaleTimeString(),
  };
}

export default function OrderStatusWidget() {
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
  } = useQuery({
    queryKey: orderKeys.status(),
    queryFn: fetchOrderStatus,
    staleTime: 0,
    gcTime: 10 * 60 * 1000,
    retry: false,
    refetchInterval: (query) =>
      query.state.data?.status === "Delivered" ? false : 5000,
    refetchIntervalInBackground: false,
  });

  if (isPending) {
    return (
      <section className="border border-slate-200 rounded-lg p-5 bg-white">
        <h2 className="font-semibold text-slate-900">
          Order tracking
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          Checking order status...
        </p>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="border border-red-200 rounded-lg p-5 bg-white">
        <h2 className="font-semibold text-slate-900">
          Order tracking
        </h2>
        <p className="text-sm text-red-700 mt-2">
          Could not check order status: {error.message}
        </p>
      </section>
    );
  }

  const delivered = data.status === "Delivered";

  return (
    <section className="border border-slate-200 rounded-lg p-5 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Order {data.orderId}
          </p>
          <h2 className="text-lg font-semibold text-slate-900 mt-1">
            {data.status}
          </h2>
        </div>

        <span
          className={`text-sm font-medium px-3 py-1 rounded ${
            delivered
              ? "bg-green-100 text-green-800"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          {delivered ? "Completed" : "In progress"}
        </span>
      </div>

      <p className="text-sm text-slate-500 mt-3" aria-live="polite">
        {delivered
          ? "Polling stopped: your order has been delivered."
          : isFetching
            ? "Checking for the next update..."
            : "Next check in approximately 5 seconds."}
      </p>

      <p className="text-xs text-slate-400 mt-2">
        Last checked: {data.checkedAt}
      </p>
    </section>
  );
}
