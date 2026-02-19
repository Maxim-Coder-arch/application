import { ScrollView, View, StyleSheet } from "react-native"
import Card from "./card";
import { cardData } from "../data/card.data";

const Home = () => {
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.cardContainer}>
        {
          cardData.map((card, index) => {
            return <Card key={index} {...card} />
          })
        }
      </View>
    </ScrollView>
  )
}

export default Home;

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: "#ffffff",
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
})