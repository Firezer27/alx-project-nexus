import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  useColorScheme,
  RefreshControl,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { loadProducts, setSearch, setSort } from "../store/productSlice";
// import { RootState, AppDispatch } from "../store";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import SkeletonCard from "../components/SkeletonCard";
import ErrorState from "../components/ErrorState";
import useFilteredProducts from "../hooks/useFilteredProducts";

export default function ProductListScreen({ navigation }: any) {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, search } = useSelector(
    (state: RootState) => state.products,
  );

  const filteredProducts = useFilteredProducts();
  const colorScheme = useColorScheme();

  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  // 🔹 Loading Skeleton State
  if (loading) {
    return (
      <View className="flex-1 flex-row flex-wrap">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </View>
    );
  }

  // 🔹 Error State
  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => dispatch(loadProducts() as any)}
      />
    );
  }

  return (
    <SafeAreaView
      className={`flex-1 ${
        colorScheme === "dark" ? "bg-black" : "bg-gray-100"
      }`}
    >
      {/* Header */}
      <View className="px-4 pt-2">
        <Text
          className={`text-2xl font-bold mb-3 ${
            colorScheme === "dark" ? "text-white" : "text-black"
          }`}
        >
          Discover Products
        </Text>
      </View>

      {/* Search Bar */}
      <SearchBar
        value={search}
        onChange={(text) => dispatch(setSearch(text))}
      />

      {/* Product Grid */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 8 }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate("Details", { product: item })}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => dispatch(loadProducts())}
          />
        }
        onEndReachedThreshold={0.5}
        onEndReached={() => {
          console.log("Reached end - ready for pagination");
        }}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-20">
            <Text
              className={`text-lg ${
                colorScheme === "dark" ? "text-gray-400" : "text-gray-500"
              }`}
            >
              No products found
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
