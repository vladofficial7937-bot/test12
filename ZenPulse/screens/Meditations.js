import React from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, StyleSheet, Dimensions, Alert } from 'react-native';
import { useAppContext } from '../context/AppContext';

const { width } = Dimensions.get('window');

const DATA = [
  { id: 1, title: 'Утренний дзен', time: '10 мин', locked: false, color: '#818CF8' },
  { id: 2, title: 'Глубокий сон', time: '15 мин', locked: false, color: '#6366F1' },
  { id: 3, title: 'Анти-стресс', time: '12 мин', locked: true, color: '#4F46E5' },
  { id: 4, title: 'Фокус', time: '8 мин', locked: true, color: '#4338CA' },
];

export default function Meditations({ navigation }) {
  const { isSubscribed } = useAppContext();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.header}>Медитации</Text>
        <View style={styles.grid}>
          {DATA.map((item) => {
            const isLocked = item.locked && !isSubscribed;
            return (
              <TouchableOpacity 
                key={item.id} 
                onPress={() => isLocked ? navigation.navigate('Paywall') : Alert.alert(item.title, 'Сессия запущена')}
                style={[styles.card, { backgroundColor: isLocked ? '#1E293B' : item.color }]}
              >
                <Text style={styles.icon}>{isLocked ? '🔒' : '🧘'}</Text>
                <View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardTime}>{item.time}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
      <TouchableOpacity style={styles.aiBtn} onPress={() => navigation.navigate('MoodModal')}>
        <Text style={styles.aiBtnText}>✨ AI Настрой дня</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  scroll: { padding: 25, paddingBottom: 100 },
  header: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginBottom: 25, marginTop: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: (width - 65) / 2, height: 170, borderRadius: 25, padding: 20, marginBottom: 15, justifyContent: 'space-between' },
  icon: { fontSize: 24 },
  cardTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cardTime: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 4 },
  aiBtn: { position: 'absolute', bottom: 30, left: 25, right: 25, backgroundColor: '#6366F1', height: 60, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  aiBtnText: { color: '#fff', fontWeight: 'bold' }
});