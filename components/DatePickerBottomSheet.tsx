import { BottomSheetView } from "@gorhom/bottom-sheet";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type DatePickerBottomSheetProps = {
  onCancel: () => void;
  onDone: () => void;
};

const DatePickerBottomSheet = ({
  onCancel,
  onDone,
}: DatePickerBottomSheetProps) => {
  const insets = useSafeAreaInsets();

  return (
    <BottomSheetView style={styles.bottomSheetViewContainer}>
      <View style={{ paddingBottom: insets.bottom }}>
        <View style={styles.actionRow}>
          <Pressable onPress={onCancel} style={styles.actionButton}>
            <Text style={styles.actionText}>Cancel</Text>
          </Pressable>
          <Pressable onPress={() => onDone()} style={styles.actionButton}>
            <Text style={styles.actionText}>Done</Text>
          </Pressable>
        </View>

        <View style={styles.pickerPlaceholder}>
          <Text style={styles.placeholderText}>
            [Dummy date picker placeholder]
          </Text>
        </View>
      </View>
    </BottomSheetView>
  );
};

export default DatePickerBottomSheet;

const styles = StyleSheet.create({
  bottomSheetViewContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1f6feb",
    paddingHorizontal: 4,
  },
  actionButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  actionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  pickerPlaceholder: {
    height: 220,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f6f7f9",
  },
  placeholderText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
});
