import { BottomSheetView } from "@gorhom/bottom-sheet";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type InfoBottomSheetProps = {
  /** The action to perform when bottom sheet is dismissed */
  onDismiss: () => void;
  /** Test ID for the component */
  testID?: string;
};

const InfoBottomSheet = ({
  onDismiss,
  testID = "info-bottom-sheet",
}: InfoBottomSheetProps) => {
  const insets = useSafeAreaInsets();

  return (
    <BottomSheetView style={styles.bottomSheetViewContainer} testID={testID}>
      {/* Header with title and close button */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Dummy Title
          </Text>
        </View>
        <Pressable onPress={onDismiss}>
          <Text style={styles.closeIcon}>×</Text>
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={styles.bodyText}>
          <Text style={styles.bodyTextBold}>Dummy content. </Text>
          This is a placeholder description for the bottom sheet body. It is
          intentionally generic so we can focus on reproducing the height issue
          with @gorhom/bottom-sheet.
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: 16 + insets.bottom }]}>
        <Pressable
          style={styles.primaryButton}
          onPress={onDismiss}
          testID={`${testID}-got-it-button`}
        >
          <Text style={styles.primaryButtonText}>Got it</Text>
        </Pressable>
      </View>
    </BottomSheetView>
  );
};

export default InfoBottomSheet;

const styles = StyleSheet.create({
  bottomSheetViewContainer: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 24,
    paddingRight: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
    flexShrink: 1,
  },
  closeIcon: {
    fontSize: 32,
    color: "#111",
    paddingHorizontal: 8,
    lineHeight: 32,
  },
  body: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#111",
  },
  bodyTextBold: {
    fontSize: 16,
    lineHeight: 24,
    color: "#111",
    fontWeight: "600",
  },
  footer: {
    padding: 24,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1f6feb",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
