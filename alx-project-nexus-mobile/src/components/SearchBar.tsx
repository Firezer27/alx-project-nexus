import { View, TextInput } from "react-native";

interface Props {
  value: string;
  onChange: (text: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <View className="px-2 mb-3">
      <TextInput
        placeholder="Search products..."
        value={value}
        onChangeText={onChange}
        className="bg-white p-3 rounded-xl border border-gray-200"
      />
    </View>
  );
}
