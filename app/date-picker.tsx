import {
  BottomSheetModal,
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";
import { Stack, useRouter } from "expo-router";
import { useCallback, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import DatePickerBottomSheet from "@/components/DatePickerBottomSheet";

export default function DatePickerScreen() {
  const router = useRouter();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handleOpenDatePickerBottomSheet = () => {
    bottomSheetModalRef.current?.present();
  };

  const handleBottomSheetCancelPress = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  const handleBottomSheetDonePress = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Date of Birth", headerShown: true }} />

      <Text style={styles.title}>Date Picker Screen</Text>

      <Pressable
        style={styles.button}
        onPress={handleOpenDatePickerBottomSheet}
      >
        <Text>Open Date Picker Bottom Sheet</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text>← Back to Home</Text>
      </Pressable>

      <BottomSheetModalProvider>
        <BottomSheetModal
          ref={bottomSheetModalRef}
          index={0}
          snapPoints={["50%"]}
          enableContentPanningGesture={false}
          handleComponent={() => null}
          backgroundStyle={styles.bottomSheetBackground}
        >
          <DatePickerBottomSheet
            onCancel={handleBottomSheetCancelPress}
            onDone={handleBottomSheetDonePress}
          />
        </BottomSheetModal>
      </BottomSheetModalProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  button: {
    marginTop: 16,
    backgroundColor: "#eee",
    padding: 24,
  },
  bottomSheetBackground: {
    borderRadius: 20,
  },
});
