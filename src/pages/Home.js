import { useState, useEffect } from 'react'
import { StyleSheet, Text, View, ScrollView, Pressable, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { logout } from '../context/firebase'
import Card from '../components/Card'
import { getConferences } from '../utils/getConferences'

export default function Home() {
  const [conferences, setConferences] = useState([])

  useEffect(() => {
    const fetchConferences = async () => {
      const data = await getConferences()
      setConferences(data)
    }
    fetchConferences()
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ConfBeer</Text>
        <Pressable
          onPress={logout}
          style={({ pressed }) => ({
            fontSize: 15,
            paddingVertical: 6,
            paddingHorizontal: 10,
            borderRadius: 8,
            backgroundColor: pressed ? '#ddd' : '#f0f0f0'
          })}
        >
          <Text style={styles.headerTitle}>Cerrar Sesión</Text>
        </Pressable>
      </View>
      <SafeAreaView style={{ flex: 1 }}>
        {conferences.length === 0 ? (
          <View style={styles.loading}>
            <ActivityIndicator />
          </View>
        ) : (
          <ScrollView>
            {conferences.map(conf => (
              <View key={conf.id} style={styles.wrapper}>
                <Card props={conf} />
              </View>
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 30
  },
  header: {
    width: '100%',
    height: 70,
    backgroundColor: '#f8f8f8',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    // sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    // sombra para Android
    elevation: 3
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333'
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginVertical: 20,
    textAlign: 'center',
    color: '#333',
    marginTop: 40
  },
  wrapper: {
    marginVertical: 10,
    width: '100%',
    alignItems: 'center'
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
