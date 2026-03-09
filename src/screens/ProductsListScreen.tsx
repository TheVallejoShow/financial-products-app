import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  RefreshControl
} from "react-native"

import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import React, { useMemo, useState, useCallback } from "react"
import { useFocusEffect, useNavigation } from "@react-navigation/native"

import { RootStackParamList } from "../navigation/AppNavigator"
import { getProducts } from "../services/productsService"
import { ProductCard } from "../components/ProductCard"
import { normalizeText } from "../utils/textUtils"
import { Product } from "../types/Product"

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Products"
>

export const ProductsListScreen = () => {

  const navigation = useNavigation<NavigationProp>()

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState("")

  const loadProducts = async () => {
    try {
      const data = await getProducts()
      setProducts(data)
      setError(null)
    } catch {
      setError("No se pudieron cargar los productos")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadProducts()
    }, [])
  )

  const onRefresh = () => {
    setRefreshing(true)
    loadProducts()
  }

  const filteredProducts = useMemo(() => {
    const normalizedSearch = normalizeText(search)

    return products.filter((product) => {
      return (
        normalizeText(product.name).includes(normalizedSearch) ||
        normalizeText(product.description).includes(normalizedSearch)
      )
    })
  }, [products, search])

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Cargando productos...</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Productos</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nombre o descripción..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.count}>
        {filteredProducts.length} resultado(s)
      </Text>

      {filteredProducts.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>
            No se encontraron productos
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate("ProductDetail", {
                  product: item
                })
              }
            />
          )}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("ProductForm")}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff"
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 12
  },

  searchInput: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },

  count: {
    marginBottom: 10,
    color: "#666",
    fontSize: 13
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  loadingText: {
    marginTop: 10
  },

  errorText: {
    color: "red",
    fontSize: 16
  },

  emptyText: {
    fontSize: 16,
    color: "#777"
  },

  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "#007AFF",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5
  },

  fabText: {
    fontSize: 30,
    color: "#fff",
    marginTop: -2
  }

})