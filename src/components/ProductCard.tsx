import React, { useState } from "react"
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native"
import { Product } from "../types/Product"

interface Props {
  product: Product
  onPress?: () => void
}

const DEFAULT_LOGO =
  "https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg"

export const ProductCard: React.FC<Props> = ({ product, onPress }) => {

  const [logo, setLogo] = useState(product.logo)

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.card}>

        <Image
          source={{ uri: logo }}
          style={styles.logo}
          resizeMode="contain"
          onError={() => setLogo(DEFAULT_LOGO)}
        />

        <View style={styles.info}>

          <Text
            style={styles.title}
            numberOfLines={1}
          >
            {product.name}
          </Text>

          <Text
            style={styles.description}
            numberOfLines={2}
          >
            {product.description}
          </Text>

        </View>

        <Text style={styles.arrow}>›</Text>

      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 2
  },

  logo: {
    width: 50,
    height: 50,
    marginRight: 14
  },

  info: {
    flex: 1
  },

  title: {
    fontSize: 16,
    fontWeight: "600"
  },

  description: {
    marginTop: 4,
    color: "#666",
    fontSize: 13
  },

  arrow: {
    fontSize: 22,
    color: "#999",
    marginLeft: 6
  }

})