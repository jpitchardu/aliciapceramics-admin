import { Box, Text } from "@/components";
import { OrderSummaryCard } from "@/components/dashboard/OrderSummaryCard";
import { ErrorState } from "@/ui/ErrorState";
import { LoadingState } from "@/ui/LoadingState";
import { useDashboardScreen } from "@/hooks/screens/useDashboardScreen";
import { theme } from "@/theme";
import { ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function Dashboard() {
  const router = useRouter();
  const { orders, isLoading, isError, error, onOrderPress } =
    useDashboardScreen();

  if (isError) {
    return (
      <ErrorState
        message={`Error loading dashboard: ${JSON.stringify(error)}`}
      />
    );
  }

  if (isLoading) {
    return <LoadingState message="Loading dashboard..." />;
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingHorizontal: theme.spacing.m,
        backgroundColor: theme.colors.primary50,
      }}
    >
      <ScrollView style={{ flex: 1 }}>
        <Text variant="title" paddingTop="xxl">
          Dashboard
        </Text>
        <Box padding="m" gap="l">
          <Box gap="s">
            <Text variant="heading">
              Upcoming Orders
              {orders && orders.length > 0 ? ` (${orders.length})` : ""}
            </Text>

            {orders && orders.length > 0 ? (
              <Box gap="s">
                {orders.map((order) => (
                  <OrderSummaryCard
                    key={order.id}
                    order={order}
                    onPress={onOrderPress}
                  />
                ))}
              </Box>
            ) : (
              <Box
                justifyContent="center"
                alignItems="center"
                paddingVertical="xl"
              >
                <Text variant="heading" color="primary900" textAlign="center">
                  No upcoming orders!
                </Text>
              </Box>
            )}
          </Box>

          <Box gap="s" marginTop="l">
            <Text variant="heading">Quick Actions</Text>
            <TouchableOpacity onPress={() => router.push("/availability")}>
              <Box
                backgroundColor="neutral50"
                padding="m"
                borderRadius="m"
                borderWidth={1}
                borderColor="neutral200"
              >
                <Text variant="heading" fontSize={16} marginBottom="xs">
                  Manage Availability
                </Text>
                <Text variant="body" color="neutral600" fontSize={14}>
                  Set your working hours for upcoming days
                </Text>
              </Box>
            </TouchableOpacity>
          </Box>
        </Box>
      </ScrollView>
    </SafeAreaView>
  );
}
