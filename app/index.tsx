import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { useCallback, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import InfoBottomSheet from "@/components/InfoBottomSheet";

export default function Index() {
  const router = useRouter();
  const infoBottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handleOpenInfoBottomSheet = () => {
    infoBottomSheetModalRef.current?.present();
  };

  const handleDismissInfoBottomSheet = useCallback(() => {
    infoBottomSheetModalRef.current?.dismiss();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gorhom Bottom Sheet Test</Text>

      <Pressable style={styles.button} onPress={handleOpenInfoBottomSheet}>
        <Text>Open InfoBottomSheet</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/date-picker")}
      >
        <Text>Go to Date Picker Screen →</Text>
      </Pressable>

      <BottomSheetModal
        ref={infoBottomSheetModalRef}
        index={0}
        enableDynamicSizing={true}
        enableContentPanningGesture={false}
        handleComponent={() => null}
        backgroundStyle={styles.bottomSheetBackground}
      >
        <InfoBottomSheet
          onDismiss={handleDismissInfoBottomSheet}
          testID="info-bottom-sheet"
        />
      </BottomSheetModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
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
