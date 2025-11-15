import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { Shield, TrendingUp, Bell, AlertCircle } from "lucide-react-native";
import Colors from "../../constant/colors";
import { mockPolicies, mockUser, mockClaims } from "../../mocks/insurance-data";
import { Policy } from "../../types/insurance";

export default function HomeScreen() {
  const activePolicies = mockPolicies.filter(p => p.status === "active");
  const totalCoverAmount = activePolicies.reduce((sum, p) => sum + p.coverAmount, 0);
  const pendingClaims = mockClaims.filter(c => c.status === "under_review" || c.status === "submitted");

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.name}>{mockUser.name}</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Bell color={Colors.light.text} size={24} />
          {pendingClaims.length > 0 && <View style={styles.badge} />}
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <View style={[styles.iconContainer, { backgroundColor: Colors.light.primary + "15" }]}>
            <Shield color={Colors.light.primary} size={24} />
          </View>
          <Text style={styles.statValue}>{activePolicies.length}</Text>
          <Text style={styles.statLabel}>Active Policies</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.iconContainer, { backgroundColor: Colors.light.secondary + "15" }]}>
            <TrendingUp color={Colors.light.secondary} size={24} />
          </View>
          <Text style={styles.statValue}>KES {(totalCoverAmount / 1000000).toFixed(1)}M</Text>
          <Text style={styles.statLabel}>Total Cover</Text>
        </View>
      </View>

      {pendingClaims.length > 0 && (
        <View style={styles.alertCard}>
          <AlertCircle color={Colors.light.warning} size={20} />
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Claims Update</Text>
            <Text style={styles.alertText}>
              You have {pendingClaims.length} claim{pendingClaims.length > 1 ? "s" : ""} under review
            </Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Policies</Text>
        {activePolicies.slice(0, 3).map(policy => (
          <PolicyCard key={policy.id} policy={policy} />
        ))}
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All Policies</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.light.primary + "15" }]}>
              <Text style={styles.actionEmoji}>📄</Text>
            </View>
            <Text style={styles.actionText}>New Claim</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.light.secondary + "15" }]}>
              <Text style={styles.actionEmoji}>💳</Text>
            </View>
            <Text style={styles.actionText}>Pay Premium</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.light.accent + "15" }]}>
              <Text style={styles.actionEmoji}>📑</Text>
            </View>
            <Text style={styles.actionText}>Documents</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: Colors.light.warning + "15" }]}>
              <Text style={styles.actionEmoji}>💬</Text>
            </View>
            <Text style={styles.actionText}>Support</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

function PolicyCard({ policy }: { policy: Policy }) {
  const getTypeEmoji = (type: string) => {
    const emojis = { motor: "🚗", health: "❤️", life: "🛡️", property: "🏠", travel: "✈️" };
    return emojis[type as keyof typeof emojis] || "📋";
  };

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  return (
    <TouchableOpacity style={styles.policyCard}>
      <View style={styles.policyHeader}>
        <View style={styles.policyIconContainer}>
          <Text style={styles.policyEmoji}>{getTypeEmoji(policy.type)}</Text>
        </View>
        <View style={styles.policyInfo}>
          <Text style={styles.policyType}>{policy.type.toUpperCase()}</Text>
          <Text style={styles.policyNumber}>{policy.policyNumber}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: Colors.light[policy.status] + "15" }]}>
          <Text style={[styles.statusText, { color: Colors.light[policy.status] }]}>
            {policy.status}
          </Text>
        </View>
      </View>
      <Text style={styles.policyDescription} numberOfLines={2}>
        {policy.description}
      </Text>
      <View style={styles.policyFooter}>
        <View>
          <Text style={styles.policyLabel}>Cover Amount</Text>
          <Text style={styles.policyValue}>{formatCurrency(policy.coverAmount)}</Text>
        </View>
        <View style={styles.divider} />
        <View>
          <Text style={styles.policyLabel}>Expires</Text>
          <Text style={styles.policyValue}>{new Date(policy.endDate).toLocaleDateString()}</Text>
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
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
    marginTop: 2,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.surface,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.light.error,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  alertCard: {
    backgroundColor: Colors.light.warning + "15",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 20,
    borderLeftWidth: 3,
    borderLeftColor: Colors.light.warning,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  alertText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 12,
  },
  policyCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  policyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  policyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.light.primary + "10",
    justifyContent: "center",
    alignItems: "center",
  },
  policyEmoji: {
    fontSize: 24,
  },
  policyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  policyType: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
    letterSpacing: 0.5,
  },
  policyNumber: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  policyDescription: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginBottom: 12,
    lineHeight: 18,
  },
  policyFooter: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  policyLabel: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginBottom: 4,
    textAlign: "center",
  },
  policyValue: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
    textAlign: "center",
  },
  divider: {
    width: 1,
    backgroundColor: Colors.light.border,
  },
  viewAllButton: {
    backgroundColor: Colors.light.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 4,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.primary,
  },
  quickActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionButton: {
    width: "48%",
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  actionEmoji: {
    fontSize: 28,
  },
  actionText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
  },
});
