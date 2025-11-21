import { Modal, View, Text, Pressable, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

export default function ModalError({ visible, message, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <MaterialIcons name="error-outline" size={40} color="#E57373" />
          <Text style={styles.text}>{message}</Text>
          <Pressable style={styles.btn} onPress={onClose}>
            <Text style={styles.btnText}>Cerrar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    width: '80%',
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 12,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555'
  },
  btn: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: '#E57373',
    borderRadius: 8
  },
  btnText: {
    color: '#FFF',
    fontSize: 14
  }
})
