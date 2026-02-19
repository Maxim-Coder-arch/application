import { StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { userData } from "../constants/configs/user.data";

export default function Menu() {
  return (
    <View style={styles.container}>
      <View style={styles.items}>
        <View style={[styles.generic, styles.searchContainer]}>
          <TextInput placeholder="Найти..." style={styles.placeHolder} />
          <Ionicons name="search" size={24} color="white" />
        </View>
        <View style={[styles.generic, styles.profileContainer]}>
          <Ionicons name="person" size={24} color="white" /> 
          <Text style={{ color: "white", fontSize: 15 }}>{userData.name}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingTop: 50,
    backgroundColor: "#ffffff",
    justifyContent: "flex-end",
  },
  items: {
    width: "100%",
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#000000",
  },
  placeHolder: {
    backgroundColor: "#fff",
    fontSize: 15,
    paddingHorizontal: 10,
    borderRadius: 10,
    paddingVertical: 3,
    width: "85%",
  },
  generic: {
    width: "50%",
  },
  searchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    columnGap: 10,
  }
});