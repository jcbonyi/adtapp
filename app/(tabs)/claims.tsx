import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { useState } from "react";
import { Plus, FileText, Clock, CheckCircle, XCircle, DollarSign } from "lucide-react-native";
import Colors from "../../constant/colors";
import { mockClaims } from "../../mocks/insurance-data";
import { Claim, ClaimStatus } from "../../types/insurance";

export default function ClaimsScreen() {
  const [selectedTab, setSelectedTab] = useState<string>("all");

  const tabs = ["all", "submitted", "under_review", "approved", "paid"];

  const filteredClaims = mockClaims.filter(claim => 
    selectedTab === "all" || claim.status === selectedTab
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.tabContainer}
        contentContainerStyle={styles.tabContent}
      >
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              selectedTab === tab && styles.tabActive
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[
              styles.tabText,
              selectedTab === tab && styles.tabTextActive
            ]}>
              {tab.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredClaims.length === 0 ? (
          <View style={styles.emptyState}>
            <FileText color={Colors.light.textSecondary} size={48} />
            <Text style={styles.emptyStateTitle}>No claims found</Text>
            <Text style={styles.emptyStateText}>
              You have not submitted any claims yet
            </Text>
          </View>
        ) : (
          filteredClaims.map(claim => (
            <ClaimCard key={claim.id} claim={claim} />
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <Plus color="#FFFFFF" size={28} />
      </TouchableOpacity>
    </View>
  );
}

function ClaimCard({ claim }: { claim: Claim }) {
  const getStatusIcon = (status: ClaimStatus) => {
    switch (status) {
      case "submitted":
        return <FileText color={Colors.light.primary} size={20} />;
      case "under_review":
        return <Clock color={Colors.light.warning} size={20} />;
      case "approved":
        return <CheckCircle color={Colors.light.success} size={20} />;
      case "paid":
        return <DollarSign color={Colors.light.secondary} size={20} />;
      case "rejected":
        return <XCircle color={Colors.light.error} size={20} />;
    }
  };

  const getStatusColor = (status: ClaimStatus) => {
    switch (status) {
      case "submitted":
        return Colors.light.primary;
      case "under_review":
        return Colors.light.warning;
      case "approved":
        return Colors.light.success;
      case "paid":
        return Colors.light.secondary;
      case "rejected":
        return Colors.light.error;
    }
  };

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  const statusColor = getStatusColor(claim.status);

  return (
    <TouchableOpacity style={styles.claimCard}>
      <View style={styles.cardHeader}>
        <View style={[styles.statusIconContainer, { backgroundColor: statusColor + "15" }]}>
          {getStatusIcon(claim.status)}
        </View>
        <View style={styles.claimInfo}>
          <Text style={styles.claimNumber}>{claim.claimNumber}</Text>
          <Text style={styles.policyNumber}>{claim.policyNumber}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + "15" }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>
            {claim.status.split("_").join(" ")}
          </Text>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {claim.description}
      </Text>

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Claim Amount</Text>
          <Text style={styles.detailValue}>{formatCurrency(claim.amount)}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Submitted</Text>
          <Text style={styles.detailValue}>
            {new Date(claim.submittedDate).toLocaleDateString()}
          </Text>
        </View>
      </View>

      {claim.documents.length > 0 && (
        <View style={styles.documentsContainer}>
          <Text style={styles.documentsLabel}>Documents ({claim.documents.length})</Text>
          <View style={styles.documentsList}>
            {claim.documents.slice(0, 2).map((doc, index) => (
              <View key={index} style={styles.documentChip}>
                <FileText color={Colors.light.primary} size={14} />
                <Text style={styles.documentName} numberOfLines={1}>{doc}</Text>
              </View>
            ))}
            {claim.documents.length > 2 && (
              <Text style={styles.moreDocuments}>+{claim.documents.length - 2} more</Text>
            )}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  tabContainer: {
    maxHeight: 50,
    paddingTop: 16,
  },
  tabContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.surface,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  tabActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
  },
  tabTextActive: {
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingTop: 12,
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
  claimCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  statusIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  claimInfo: {
    flex: 1,
    marginLeft: 12,
  },
  claimNumber: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.light.text,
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
    marginBottom: 12,
  },
  detailsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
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
    fontSize: 13,
    fontWeight: "700",
    color: Colors.light.text,
  },
  documentsContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  documentsLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 8,
  },
  documentsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  documentChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.primary + "10",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
    maxWidth: "48%",
  },
  documentName: {
    fontSize: 11,
    color: Colors.light.primary,
    fontWeight: "500",
    flex: 1,
  },
  moreDocuments: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 16,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.light.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
