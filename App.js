import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from './src/pages/Home'
import CardDetail from './src/components/CardDetail'
import Login from './src/pages/Login'
import Register from './src/pages/Register'
import { auth } from './src/context/firebase'

const Stack = createNativeStackNavigator()

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    return onAuthStateChanged(auth, firebaseUser => {
      setUser(firebaseUser)
      setLoading(false)
    })
  }, [])

  if (loading) return null

  // return (
  //   <NavigationContainer>
  //     {user ? (
  //       <Home />
  //     ) : (
  //       <Stack.Navigator>
  //         <Stack.Screen name="Login" component={Login} />
  //         <Stack.Screen name="Register" component={Register} />
  //       </Stack.Navigator>
  //     )}
  //   </NavigationContainer>
  // )

  return (
    <NavigationContainer>
      {/* <Stack.Navigator screenOptions={{ headerShown: false }}> */}
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="CardDetail" component={CardDetail} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}
