import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { NavigationContainer } from "@react-navigation/native"

import { ProductsListScreen } from "../screens/ProductsListScreen"
import { ProductDetailScreen } from "../screens/ProductDetailScreen"
import { Product } from "../types/Product"
import { ProductFormScreen } from "../screens/ProductFormScreen"

export type RootStackParamList = {
  Products: undefined
  ProductDetail: { product: Product }
  ProductForm: { product?: Product } | undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>()

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Products"
          component={ProductsListScreen}
          options={{ title: "Productos Financieros" }}
        />

        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ title: "Detalle Producto" }}
        />

        <Stack.Screen
          name="ProductForm"
          component={ProductFormScreen}
          options={{ title: "Agregar Producto" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  )
}