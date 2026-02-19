import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabIcon({ name, label, color, size }) {
  return (
    <View style={{ alignItems: 'center'}}>
      <Ionicons name={name} size={size} color={color} />
      <Text style={{ color, fontSize: 12, marginTop: 2 }}>{label}</Text>
    </View>
  );
}