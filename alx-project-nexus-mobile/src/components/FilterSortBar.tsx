import { View, TouchableOpacity, Text } from "react-native";

interface Props {
  onSortAsc: () => void;
  onSortDesc: () => void;
}

export default function FilterSortBar({ onSortAsc, onSortDesc }: Props) {
  return (
    <View className="flex-row justify-between mb-3">
      <TouchableOpacity
        onPress={onSortAsc}
        className="bg-black px-4 py-2 rounded-lg"
      >
        <Text className="text-white">Price ↑</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onSortDesc}
        className="bg-black px-4 py-2 rounded-lg"
      >
        <Text className="text-white">Price ↓</Text>
      </TouchableOpacity>
    </View>
  );
}
