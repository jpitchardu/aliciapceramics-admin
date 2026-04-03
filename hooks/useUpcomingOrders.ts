import { useQuery } from "@tanstack/react-query";
import { fetchUpcomingOrders } from "@/api/data/orders";

export function useUpcomingOrders() {
  return useQuery({
    queryKey: ["orders", "upcoming"],
    queryFn: fetchUpcomingOrders,
  });
}
