import { useState } from 'react'
import { StyleSheet, Text, View, Pressable, TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { login } from '../context/firebase'

export default function Login() {
  const [email, setEmail] = useState('iglesiasfacu14@gmail.com')
  const [password, setPassword] = useState('123456789')

  const navigation = useNavigation()

  const handleLogin = async () => {
    if (!email) return console.error('Ingrese un email')
    if (!password) return console.error('Ingrese una contraseña')
    const response = await login(email, password)
    typeof response === 'string' ? console.error(response) : console.log(response)
  }

  const goToRegister = () => {
    navigation.navigate('Register')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar sesión</Text>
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
      <Pressable style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>Ingresar</Text>
      </Pressable>

      <Pressable onPress={goToRegister}>
        <Text style={styles.link}>Registrarse</Text>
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
