import { StyleSheet, Text, View } from "react-native";
import TabIcon from "../generics/ionicTabs";

const Generic = () => {
  return (
    <View style={styles.container}>
      <TabIcon name="home" label="Главная" color="white" size={20} />
      <TabIcon name="stats-chart" label="Категории" color="white" size={20} />
      <TabIcon name="checkmark" label="Уже покупали" color="white" size={20} />
      <TabIcon name="people" label="Популярное" color="white" size={20} />
      <TabIcon name="cart" label="Корзина" color="white" size={20} />
    </View>
  )
}

export default Generic;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 100,
    backgroundColor: "#000000",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 10,
  },
})