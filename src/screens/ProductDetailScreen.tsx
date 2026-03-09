import React, { useState } from "react"
import { View, Text, StyleSheet, Image, Alert, TouchableOpacity } from "react-native"
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native"
import { RootStackParamList } from "../navigation/AppNavigator"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { useToast } from "../hooks/useToast"
import { deleteProduct } from "../services/productsService"

type NavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    "Products"
>

type RouteProps = RouteProp<RootStackParamList, "ProductDetail">

const DEFAULT_LOGO =
    "https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg"

export const ProductDetailScreen = () => {

    const navigation = useNavigation<NavigationProp>()
    const route = useRoute<RouteProps>()
    const toast = useToast()

    const { product } = route.params
    const [logo, setLogo] = useState(product.logo)

    const handleDelete = () => {

        Alert.alert(
            "Eliminar producto",
            "¿Estás seguro de eliminar este producto?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: confirmDelete
                }
            ]
        )

    }

    const confirmDelete = async () => {

        try {

            await deleteProduct(product.id)

            toast.success("Producto eliminado")

            navigation.navigate("Products")

        } catch {

            toast.error("Error al eliminar")

        }

    }

    return (

        <View style={styles.container}>

            <View style={styles.card}>

                <Image
                    source={{ uri: logo }}
                    style={styles.logo}
                    resizeMode="contain"
                    onError={() => setLogo(DEFAULT_LOGO)}
                />

                <Text style={styles.name}>
                    {product.name}
                </Text>

                <View style={styles.row}>
                    <Text style={styles.label}>ID</Text>
                    <Text style={styles.value}>{product.id}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Descripción</Text>
                    <Text style={styles.value}>{product.description}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Liberación</Text>
                    <Text style={styles.value}>{product.date_release}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Revisión</Text>
                    <Text style={styles.value}>{product.date_revision}</Text>
                </View>

            </View>

            <View style={styles.actions}>

                <TouchableOpacity
                    style={styles.editButton}
                    onPress={() =>
                        navigation.navigate("ProductForm", { product })
                    }
                >
                    <Text style={styles.editText}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={handleDelete}
                >
                    <Text style={styles.deleteText}>Eliminar</Text>
                </TouchableOpacity>

            </View>

        </View>

    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F5F7FA",
        padding: 20
    },

    card: {
        backgroundColor: "#FFF",
        borderRadius: 12,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 8,
        elevation: 3
    },

    logo: {
        width: 120,
        height: 80,
        alignSelf: "center",
        marginBottom: 16
    },

    name: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 12
    },

    label: {
        fontWeight: "600",
        color: "#555"
    },

    value: {
        color: "#111",
        maxWidth: "60%",
        textAlign: "right"
    },

    actions: {
        marginTop: 30,
        gap: 12
    },

    editButton: {
        backgroundColor: "#FFC107",
        padding: 14,
        borderRadius: 8,
        alignItems: "center"
    },

    editText: {
        fontWeight: "600",
        color: "#000"
    },

    deleteButton: {
        backgroundColor: "#E53935",
        padding: 14,
        borderRadius: 8,
        alignItems: "center"
    },

    deleteText: {
        fontWeight: "600",
        color: "#FFF"
    }

})