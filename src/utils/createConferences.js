import { setDoc, doc } from 'firebase/firestore'
import { db } from '../context/firebase'

// llamar useEffect
export async function createConferences() {
  const conferences = [
    {
      id: '1',
      imagen:
        'https://images.squarespace-cdn.com/content/v1/58b055e16b8f5ba0b946ac0a/1597405367600-HPZ8CRVF6RY7X4OT7WNM/Seminario+Virtual+Somos+Cerveceros?format=1500w',
      nombre_conferencia: 'Secretos de la Cerveza Artesanal',
      nombre_disertante: 'John Smith',
      hora_inicio: '10:00 AM',
      hora_finalizacion: '11:00 AM',
      latitud: '-32.480101188808725',
      longitud: '-58.229673226899045'
    },
    {
      id: '2',
      imagen:
        'https://alafresca.com.ar/wp-content/uploads/2021/10/WhatsApp-Image-2021-06-11-at-2.58.11-PM-1024x1024.jpeg',
      nombre_conferencia: 'Innovaciones en la Fabricación de Cerveza',
      nombre_disertante: 'Alice Johnson',
      hora_inicio: '11:15 AM',
      hora_finalizacion: '12:15 PM',
      latitud: '-32.47899463315341',
      longitud: '-58.2334709515208'
    },
    {
      id: '3',
      imagen: 'https://www.mundocerveza.com/wp-content/uploads/2019/08/Vice-1.jpg',
      nombre_conferencia: 'Maridaje de Cerveza y Comida',
      nombre_disertante: 'Michael Davis',
      hora_inicio: '01:00 PM',
      hora_finalizacion: '02:00 PM',
      latitud: '-32.48146915436592',
      longitud: '-58.23629045965361'
    },
    {
      id: '4',
      imagen: 'https://pulsocervecero.com/wp-content/uploads/2019/05/pulsocervecero_somoscerveceros_festival_villa.jpg',
      nombre_conferencia: 'Tendencias Actuales en Cervecería',
      nombre_disertante: 'Emily Adams',
      hora_inicio: '02:15 PM',
      hora_finalizacion: '03:15 PM',
      latitud: '-32.480101188808725',
      longitud: '-58.229673226899045'
    },
    {
      id: '5',
      imagen: 'https://prensamasiva.com/wp-content/uploads/2021/10/Captura-de-Pantalla-2021-10-28-a-las-10.12.07.png',
      nombre_conferencia: 'Cervezas Artesanales y Sostenibilidad',
      nombre_disertante: 'David Wilson',
      hora_inicio: '03:30 PM',
      hora_finalizacion: '04:30 PM',
      latitud: '-32.49992625655226',
      longitud: '-58.222316789631655'
    },
    {
      id: '6',
      imagen: 'https://www.mundocerveza.com/wp-content/uploads/2019/08/Vice-1.jpg',
      nombre_conferencia: 'El Arte de Degustar Cerveza',
      nombre_disertante: 'Linda Martinez',
      hora_inicio: '04:45 PM',
      hora_finalizacion: '05:45 PM',
      latitud: '-32.480101188808725',
      longitud: '-58.229673226899045'
    },
    {
      id: '7',
      imagen: 'https://pulsocervecero.com/wp-content/uploads/2019/05/pulsocervecero_somoscerveceros_festival_villa.jpg',
      nombre_conferencia: 'Historia de la Cerveza en América',
      nombre_disertante: 'Robert Green',
      hora_inicio: '06:00 PM',
      hora_finalizacion: '07:00 PM',
      latitud: '-32.48146915436592',
      longitud: '-58.23629045965361'
    },
    {
      id: '8',
      imagen: 'https://prensamasiva.com/wp-content/uploads/2021/10/Captura-de-Pantalla-2021-10-28-a-las-10.12.07.png',
      nombre_conferencia: 'Cervecerías Locales y Comunidad',
      nombre_disertante: 'Sarah Johnson',
      hora_inicio: '07:15 PM',
      hora_finalizacion: '08:15 PM',
      latitud: '-32.43397578993588',
      longitud: '-58.20651419793833'
    },
    {
      id: '9',
      imagen:
        'https://images.squarespace-cdn.com/content/v1/58b055e16b8f5ba0b946ac0a/1597405367600-HPZ8CRVF6RY7X4OT7WNM/Seminario+Virtual+Somos+Cerveceros?format=1500w',
      nombre_conferencia: 'El Futuro de la Cerveza Artesanal',
      nombre_disertante: 'Mark Davis',
      hora_inicio: '08:30 PM',
      hora_finalizacion: '09:30 PM',
      latitud: '-32.49992625655226',
      longitud: '-58.222316789631655'
    },
    {
      id: '10',
      imagen: 'https://www.mundocerveza.com/wp-content/uploads/2019/08/Vice-1.jpg',
      nombre_conferencia: 'Cervezas del Mundo: Una Exploración',
      nombre_disertante: 'Elena Rodriguez',
      hora_inicio: '09:45 PM',
      hora_finalizacion: '10:45 PM',
      latitud: '-32.48146915436592',
      longitud: '-58.23629045965361'
    }
  ]
  for (const conf of conferences) {
    await setDoc(doc(db, 'confbeer', conf.id), conf)
  }
}
