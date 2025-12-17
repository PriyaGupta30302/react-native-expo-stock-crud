import { View, StyleSheet } from "react-native";
import { StockProvider } from "../src/context/StockContext";
import Navbar from "../src/components/Navbar";

export default function RootLayout() {
  return (
    <StockProvider>
      <View style={styles.container}>
        <Navbar />
      </View>
    </StockProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
