import { Image, StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';

interface CardProps {
  title: string,
  description: string,
  image: string,
}

const Card = ({ title, description, image }: CardProps) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.contentContainer}>
        <Text style={{ fontSize: 20 }}>{title}</Text>
        <Text>{(Math.random() * (5 - 2) + 3).toFixed(1)}</Text>
        <Text>{description}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button}>
            <Text style={{ color: "white", fontSize: 15 }}>Заказать</Text>
          </TouchableOpacity>
          <Ionicons name="cart" size={24} color="black" />
          <Ionicons name="heart" size={24} color="black" />
        </View>
      </View>
    </View>
  )
}

export default Card;

const styles = StyleSheet.create({
  container: {
    width: "48%",
    minHeight: 280,
    backgroundColor: "#e9e9e9",
    borderRadius: 8,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    justifyContent: "space-between",
    rowGap: 20,
  },
  image: {
    width: "100%", 
    height: 200,
    borderRadius: 8,
  },
  contentContainer: {
    width: "100%",
    rowGap: 10,
  },
  button: {
    width: "50%",
    height: 30,
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    columnGap: 10,
  }
});