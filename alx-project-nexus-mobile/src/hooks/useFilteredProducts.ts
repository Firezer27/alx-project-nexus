import { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";

export default function useFilteredProducts() {
  const { products, search, category, sort } = useSelector(
    (state: RootState) => state.products,
  );

  return useMemo(() => {
    let filtered = [...products];

    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (sort === "asc") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, search, category, sort]);
}
