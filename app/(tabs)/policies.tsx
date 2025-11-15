import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { useState } from "react";
import { Search, Filter } from "lucide-react-native";
import Colors from "../../constant/colors";
import { mockPolicies } from "../../mocks/insurance-data";
import { Policy, PolicyType } from "../../types/insurance";

export default function PoliciesScreen() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filters = ["all", "motor", "health", "life", "property"];

  const filteredPolicies = mockPolicies.filter(policy => {
    const matchesSearch = policy.policyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === "all" || policy.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search color={Colors.light.textSecondary} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search policies..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={Colors.light.textSecondary}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter color={Colors.light.primary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {filters.map(filter => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterChip,
              selectedFilter === filter && styles.filterChipActive
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[
              styles.filterChipText,
              selectedFilter === filter && styles.filterChipTextActive
            ]}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredPolicies.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No policies found</Text>
          </View>
        ) : (
          filteredPolicies.map(policy => (
            <PolicyCard key={policy.id} policy={policy} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

function PolicyCard({ policy }: { policy: Policy }) {
  const getTypeEmoji = (type: PolicyType) => {
    const emojis = { motor: "🚗", health: "❤️", life: "🛡️", property: "🏠", travel: "✈️" };
    return emojis[type] || "📋";
  };

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  const getDaysUntilExpiry = () => {
    const today = new Date();
    const expiry = new Date(policy.endDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilExpiry();

  return (
    <TouchableOpacity style={styles.policyCard}>
      <View style={styles.cardHeader}>
        <View style={styles.policyIconContainer}>
          <Text style={styles.policyEmoji}>{getTypeEmoji(policy.type)}</Text>
        </View>
        <View style={styles.policyInfo}>
          <Text style={styles.policyType}>{policy.type.toUpperCase()}</Text>
          <Text style={styles.policyNumber}>{policy.policyNumber}</Text>
          <Text style={styles.insurer}>{policy.insurer}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: Colors.light[policy.status] + "15" }]}>
          <Text style={[styles.statusText, { color: Colors.light[policy.status] }]}>
            {policy.status}
          </Text>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {policy.description}
      </Text>

      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Premium</Text>
          <Text style={styles.detailValue}>{formatCurrency(policy.premium)}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Cover Amount</Text>
          <Text style={styles.detailValue}>{formatCurrency(policy.coverAmount)}</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View>
          <Text style={styles.footerLabel}>Start Date</Text>
          <Text style={styles.footerValue}>{new Date(policy.startDate).toLocaleDateString()}</Text>
        </View>
        <View style={styles.expiryContainer}>
          <Text style={styles.footerLabel}>Expires In</Text>
          <Text style={[
            styles.footerValue,
            daysLeft < 30 && styles.expiryWarning,
            daysLeft < 0 && styles.expiryExpired
          ]}>
            {daysLeft < 0 ? "Expired" : `${daysLeft} days`}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.text,
  },
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: Colors.light.surface,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  filterContainer: {
    marginTop: 12,
    maxHeight: 50,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.surface,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  filterChipActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
  },
  filterChipTextActive: {
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingTop: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  policyCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  policyIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: Colors.light.primary + "10",
    justifyContent: "center",
    alignItems: "center",
  },
  policyEmoji: {
    fontSize: 28,
  },
  policyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  policyType: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.light.text,
    letterSpacing: 0.5,
  },
  policyNumber: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  insurer: {
    fontSize: 12,
    color: Colors.light.primary,
    marginTop: 4,
    fontWeight: "500",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  description: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 18,
    marginBottom: 16,
  },
  detailsGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  detailItem: {
    flex: 1,
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
  },
  detailLabel: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  footerLabel: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  footerValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
  },
  expiryContainer: {
    alignItems: "flex-end",
  },
  expiryWarning: {
    color: Colors.light.warning,
  },
  expiryExpired: {
    color: Colors.light.error,
  },
});
