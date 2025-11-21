import { getDocs, collection } from 'firebase/firestore'
import { db } from '../context/firebase'

export async function getConferences() {
  const query = await getDocs(collection(db, 'confbeer'))
  const data = query.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
  return data
}
