import { useState } from 'react'
import { StyleSheet, Text, View, Pressable, TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { register } from '../context/firebase'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigation = useNavigation()

  const handleRegister = async () => {
    if (!email) return console.error('Ingrese un email')
    if (!password) return console.error('Ingrese una contraseña')
    const response = await register(email, password)
    typeof response === 'string' ? console.error(response) : console.log(response)
  }

  const goToLogin = () => {
    navigation.navigate('Login')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear cuenta</Text>
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />

      <Pressable style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnText}>Registrarse</Text>
      </Pressable>
      <Pressable onPress={goToLogin}>
        <Text style={styles.link}>Iniciar sesión</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 50,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 14,
    fontSize: 16
  },
  btn: {
    backgroundColor: '#1E88E5',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600'
  },
  link: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 14,
    color: '#1E88E5'
  }
})
