import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrderNotes } from "@/api/data/orders";

export function useUpdateOrderNotes() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      orderId,
      notes,
    }: {
      orderId: string;
      notes: string | null;
    }) => updateOrderNotes(orderId, notes),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["order", variables.orderId] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
