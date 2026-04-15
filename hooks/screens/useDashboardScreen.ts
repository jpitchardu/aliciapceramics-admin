import { useUpcomingOrders } from "@/hooks/useUpcomingOrders";
import { useRouter } from "expo-router";
import { useCallback } from "react";

export function useDashboardScreen() {
  const router = useRouter();
  const ordersResponse = useUpcomingOrders();

  const onOrderPress = useCallback(
    (orderId: string) => {
      router.push(`/orders/${orderId}`);
    },
    [router],
  );

  return {
    orders: ordersResponse.data,
    isLoading: !ordersResponse.isSuccess,
    isError: ordersResponse.isError,
    error: ordersResponse.error,
    onOrderPress,
  };
}
