import React, { useState } from "react"
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from "react-native"

import { RouteProp, useNavigation, useRoute } from "@react-navigation/native"
import { createProduct, updateProduct } from "../services/productsService"
import { useToast } from "../hooks/useToast"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "../navigation/AppNavigator"

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Products"
>

type ProductFormRouteProp = RouteProp<RootStackParamList, "ProductForm">

export const ProductFormScreen = () => {

  const navigation = useNavigation<NavigationProp>()
  const route = useRoute<ProductFormRouteProp>()
  const toast = useToast()

  const product = route.params?.product

  const [form, setForm] = useState({
    id: product?.id || "",
    name: product?.name || "",
    description: product?.description || "",
    logo: product?.logo || "",
    date_release: product?.date_release || "",
    date_revision: product?.date_revision || ""
  })

  const [errors, setErrors] = useState<any>({})

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value })
  }

  const handleReleaseDate = (value: string) => {

    const releaseDate = new Date(value)

    if (isNaN(releaseDate.getTime())) {
      handleChange("date_release", value)
      return
    }

    const revisionDate = new Date(releaseDate)
    revisionDate.setFullYear(releaseDate.getFullYear() + 1)

    setForm({
      ...form,
      date_release: value,
      date_revision: revisionDate.toISOString().split("T")[0]
    })
  }

  const validate = () => {

    const newErrors: any = {}

    if (form.id.length < 3 || form.id.length > 10)
      newErrors.id = "ID entre 3 y 10 caracteres"

    if (form.name.length < 5 || form.name.length > 100)
      newErrors.name = "Nombre entre 5 y 100 caracteres"

    if (form.description.length < 10 || form.description.length > 200)
      newErrors.description = "Descripción entre 10 y 200 caracteres"

    if (!form.logo)
      newErrors.logo = "Logo requerido"

    if (!form.date_release)
      newErrors.date_release = "Fecha requerida"

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {

    if (!validate()) return

    try {

      if (product) {

        await updateProduct(form)
        toast.success("Producto actualizado")

      } else {

        await createProduct(form)
        toast.success("Producto creado")

      }

      navigation.navigate("Products")

    } catch {

      toast.error("Error al guardar")

    }

  }

  const resetForm = () => {

    setForm({
      id: "",
      name: "",
      description: "",
      logo: "",
      date_release: "",
      date_revision: ""
    })

    setErrors({})
  }

  return (

    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <View style={styles.card}>

        <Text style={styles.title}>
          {product ? "Editar Producto" : "Agregar Producto"}
        </Text>

        {/* ID */}
        <Text style={styles.label}>ID</Text>
        <TextInput
          style={[styles.input, errors.id && styles.inputError]}
          value={form.id}
          editable={!product}
          placeholder="Ej: card123"
          onChangeText={(text) => handleChange("id", text)}
        />
        {errors.id && <Text style={styles.error}>{errors.id}</Text>}

        {/* NAME */}
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={[styles.input, errors.name && styles.inputError]}
          value={form.name}
          placeholder="Nombre del producto"
          onChangeText={(text) => handleChange("name", text)}
        />
        {errors.name && <Text style={styles.error}>{errors.name}</Text>}

        {/* DESCRIPTION */}
        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, errors.description && styles.inputError]}
          value={form.description}
          placeholder="Descripción del producto"
          multiline
          onChangeText={(text) => handleChange("description", text)}
        />
        {errors.description && (
          <Text style={styles.error}>{errors.description}</Text>
        )}

        {/* LOGO */}
        <Text style={styles.label}>Logo URL</Text>
        <TextInput
          style={[styles.input, errors.logo && styles.inputError]}
          value={form.logo}
          placeholder="https://..."
          autoCapitalize="none"
          onChangeText={(text) => handleChange("logo", text)}
        />
        {errors.logo && <Text style={styles.error}>{errors.logo}</Text>}

        {/* RELEASE DATE */}
        <Text style={styles.label}>Fecha liberación</Text>
        <TextInput
          style={[styles.input, errors.date_release && styles.inputError]}
          value={form.date_release}
          placeholder="YYYY-MM-DD"
          keyboardType="numbers-and-punctuation"
          onChangeText={handleReleaseDate}
        />
        {errors.date_release && (
          <Text style={styles.error}>{errors.date_release}</Text>
        )}

        {/* REVISION DATE */}
        <Text style={styles.label}>Fecha revisión</Text>
        <TextInput
          style={[styles.input, styles.disabled]}
          value={form.date_revision}
          editable={false}
        />

        {/* BUTTONS */}

        <View style={styles.buttons}>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={resetForm}
          >
            <Text style={styles.resetText}>
              Reiniciar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitText}>
              {product ? "Actualizar" : "Agregar"}
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </ScrollView>
  )
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
    backgroundColor: "#F5F7FA"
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

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center"
  },

  label: {
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 10
  },

  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 12,
    fontSize: 14
  },

  disabled: {
    backgroundColor: "#EEE"
  },

  inputError: {
    borderColor: "#E53935"
  },

  error: {
    color: "#E53935",
    fontSize: 12,
    marginTop: 4
  },

  buttons: {
    flexDirection: "row",
    marginTop: 30,
    gap: 10
  },

  resetButton: {
    flex: 1,
    backgroundColor: "#ECEFF1",
    padding: 14,
    borderRadius: 8,
    alignItems: "center"
  },

  resetText: {
    fontWeight: "600"
  },

  submitButton: {
    flex: 1,
    backgroundColor: "#1976D2",
    padding: 14,
    borderRadius: 8,
    alignItems: "center"
  },

  submitText: {
    color: "#FFF",
    fontWeight: "600"
  }

})