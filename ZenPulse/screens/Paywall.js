import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import { useAppContext } from '../context/AppContext';

export default function Paywall({ navigation }) {
  const { setIsSubscribed } = useAppContext();

  const handleSubscribe = () => {
    setIsSubscribed(true);
    navigation.replace('Meditations');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Text style={styles.brand}>ZENPULSE</Text>
        <Text style={styles.title}>Ваш путь к осознанности</Text>
        
        <View style={styles.card}>
          <Text style={styles.feature}>✦ 500+ сессий медитации</Text>
          <Text style={styles.feature}>✦ Персональный AI-настрой</Text>
          <Text style={styles.feature}>✦ Оффлайн доступ 24/7</Text>
        </View>

        <TouchableOpacity style={styles.planActive}>
          <Text style={styles.planTitle}>Годовой Premium</Text>
          <Text style={styles.planPrice}>2 990 ₽ / год</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity onPress={handleSubscribe} style={styles.mainBtn}>
          <Text style={styles.btnText}>ПОПРОБОВАТЬ БЕСПЛАТНО</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Meditations')}>
          <Text style={styles.skip}>Продолжить бесплатно</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { flex: 1, padding: 30, justifyContent: 'center', alignItems: 'center' },
  brand: { color: '#818CF8', fontWeight: 'bold', letterSpacing: 4, marginBottom: 10 },
  title: { color: '#fff', fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  card: { backgroundColor: '#1E293B', padding: 25, borderRadius: 25, width: '100%', marginBottom: 30 },
  feature: { color: '#94A3B8', fontSize: 16, marginBottom: 12 },
  planActive: { width: '100%', backgroundColor: '#232E45', padding: 20, borderRadius: 20, borderWidth: 2, borderColor: '#6366F1' },
  planTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  planPrice: { color: '#94A3B8', marginTop: 4 },
  footer: { padding: 30, paddingBottom: 40 },
  mainBtn: { backgroundColor: '#6366F1', height: 65, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  skip: { color: '#64748B', textAlign: 'center', marginTop: 20 }
});