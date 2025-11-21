import { useState } from 'react'
import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import beerImg from '../assets/beerDefault.jpg'

export default function Card({ props }) {
  const [imgError, setImgError] = useState(false)

  const navigation = useNavigation()

  return (
    <View style={styles.card}>
      <Pressable onPress={() => navigation.navigate('CardDetail', { props })}>
        <Image
          source={imgError || !props.imagen ? beerImg : { uri: props.imagen }}
          style={styles.image}
          onError={() => setImgError(true)}
        />
        <View style={styles.info}>
          <Text style={styles.title}>{props.nombre_conferencia}</Text>
          <Text style={styles.subtitle}>Disertante: {props.nombre_disertante}</Text>
          <Text style={styles.time}>
            {props.hora_inicio} - {props.hora_finalizacion}
          </Text>
        </View>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 10,
    overflow: 'hidden',
    elevation: 4, // sombra android
    shadowColor: '#000', // sombra ios
    shadowRadius: 6,
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 }
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover'
  },
  info: {
    padding: 12
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4
  },
  time: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500'
  }
})
