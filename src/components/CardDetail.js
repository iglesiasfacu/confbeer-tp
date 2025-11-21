import { useState } from 'react'
import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
// import MapView from 'react-native-maps' // no compatible con web
import { AntDesign, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons'
import beerImg from '../assets/beerDefault.jpg'

export default function CardDetail({ route, navigation }) {
  const [imgError, setImgError] = useState(false)
  const props = route.params.props

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Image
          source={imgError || !props.imagen ? beerImg : { uri: props.imagen }}
          style={styles.image}
          onError={() => setImgError(true)}
          resizeMode="cover"
        />
        <View style={styles.content}>
          <Text style={styles.title}>{props.nombre_conferencia}</Text>
          <View style={styles.row}>
            <MaterialIcons name="person" size={20} color="#555" />
            <Text style={styles.info}>{props.nombre_disertante}</Text>
          </View>
          <View style={styles.row}>
            <AntDesign name="clock-circle" size={18} color="#555" />
            <Text style={styles.info}>
              {props.hora_inicio} - {props.hora_finalizacion}
            </Text>
          </View>
          <View style={styles.row}>
            <MaterialCommunityIcons name="latitude" size={20} color="#555" />
            <Text style={styles.info}>{props.latitud}</Text>
          </View>
          <View style={styles.row}>
            <MaterialCommunityIcons name="longitude" size={20} color="#555" />
            <Text style={styles.info}>{props.longitud}</Text>
          </View>
          <Pressable style={styles.btn} onPress={() => navigation.goBack()}>
            <Text style={styles.btnText}>Volver</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  image: {
    width: '100%',
    height: 260
  },
  content: {
    padding: 20
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8
  },
  info: {
    fontSize: 16,
    color: '#444'
  },
  subtitle: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600'
  },
  description: {
    marginTop: 6,
    fontSize: 15,
    color: '#555',
    lineHeight: 20
  },
  btn: {
    marginTop: 30,
    paddingVertical: 14,
    backgroundColor: '#1565C0',
    borderRadius: 10
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center'
  }
})
