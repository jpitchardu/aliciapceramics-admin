import { Box, Text } from "@/components";
import { TouchableOpacity } from "react-native";

type OrderSummaryCardProps = {
  order: {
    id: string;
    name: string | null;
    type: string | null;
    due_date: string | null;
    timeline: string | null;
    notes: string | null;
    customers: { name: string } | null;
    order_details: { id: string; quantity: number; completed_quantity: number | null; type: string }[];
  };
  onPress: (id: string) => void;
};

function formatDueDate(dateString: string | null): string {
  if (!dateString) return "No due date";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function OrderSummaryCard({ order, onPress }: OrderSummaryCardProps) {
  const title = order.customers?.name || order.name || "Order";
  const dateString = order.due_date || order.timeline;

  const pendingItems = order.order_details
    .map((detail) => ({
      type: detail.type,
      remaining: detail.quantity - (detail.completed_quantity ?? 0),
    }))
    .filter((item) => item.remaining > 0);

  return (
    <TouchableOpacity onPress={() => onPress(order.id)} activeOpacity={0.75}>
      <Box
        backgroundColor="neutral50"
        padding="m"
        borderRadius="m"
        borderWidth={1}
        borderColor="neutral200"
        gap="s"
      >
        <Text variant="label" color="neutral600" fontSize={10}>
          {title}
        </Text>

        <Box gap="xs">
          {pendingItems.length > 0 ? (
            pendingItems.map((item, index) => (
              <Box key={index} flexDirection="row" alignItems="center" gap="xs">
                <Box
                  width={4}
                  height={4}
                  borderRadius="s"
                  backgroundColor="primary500"
                />
                <Text variant="body" fontSize={15} fontWeight="500">
                  {item.remaining}× {item.type}
                </Text>
              </Box>
            ))
          ) : (
            <Text variant="body" fontSize={14} color="neutral600">
              All pieces complete
            </Text>
          )}
        </Box>

        <Text variant="body" color="neutral700" fontSize={13}>
          Due {formatDueDate(dateString)}
        </Text>

        {order.notes && order.notes.length > 0 ? (
          <Text variant="body" color="primary700" fontSize={13} numberOfLines={2}>
            {order.notes}
          </Text>
        ) : null}
      </Box>
    </TouchableOpacity>
  );
}
