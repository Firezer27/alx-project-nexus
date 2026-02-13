import { View, Text, Image, TouchableOpacity } from "react-native";
import { Product } from "../types/product";

interface Props {
  product: Product;
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-2xl shadow-md p-3 m-2 flex-1"
    >
      <Image
        source={{ uri: product.image }}
        className="h-32 w-full rounded-xl"
        resizeMode="contain"
      />

      <Text className="mt-2 text-sm text-gray-500">{product.category}</Text>

      <Text numberOfLines={1} className="font-semibold text-base mt-1">
        {product.title}
      </Text>

      <Text className="text-lg font-bold mt-2 text-black">
        ${product.price}
      </Text>
    </TouchableOpacity>
  );
}
