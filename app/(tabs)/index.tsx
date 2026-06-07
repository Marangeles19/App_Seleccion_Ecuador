import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#FFF8D6', '#E8F4FF', '#DCEBFF']}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={require('../../assets/images/logo_ecuador.png')}
          style={styles.logo}
        />

        <Text style={styles.title}>
          Selección Ecuatoriana de Fútbol
        </Text>

        <Text style={styles.subtitle}>
          La Tri 🇪🇨
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Información General</Text>
          <Text style={styles.info}>⚽ Apodo: La Tri</Text>
          <Text style={styles.info}>🌎 Confederación: CONMEBOL</Text>
          <Text style={styles.info}>🏆 Federación: FEF</Text>
          <Text style={styles.info}>📅 Fundación: 1925</Text>
        </View>

       <View style={styles.card}>
        <Text style={styles.cardTitle}>Participaciones Mundialistas</Text>

        <Text style={styles.info}>✅ Corea-Japón 2002</Text>
        <Text style={styles.info}>✅ Alemania 2006</Text>
        <Text style={styles.info}>✅ Brasil 2014</Text>
        <Text style={styles.info}>✅ Catar 2022</Text>
        <Text style={styles.info}>🎯 Mejor resultado: Octavos de Final (2006)</Text>
      </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Jugadores Destacados</Text>
          <Text style={styles.info}>⭐ Enner Valencia</Text>
          <Text style={styles.info}>⭐ Moisés Caicedo</Text>
          <Text style={styles.info}>⭐ Willian Pacho</Text>
          <Text style={styles.info}>⭐ Piero Hincapié</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },

  container: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },

  logo: {
    width: 180,
    height: 180,
    marginTop: 30,
    resizeMode: 'contain',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#003893',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 18,
    color: '#D52B1E',
    marginBottom: 20,
    marginTop: 5,
  },

  card: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#003893',
    marginBottom: 10,
  },

  info: {
    fontSize: 16,
    color: '#333',
    marginBottom: 6,
  },
});