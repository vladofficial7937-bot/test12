import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, SafeAreaView, 
  ScrollView, Dimensions, StatusBar, Alert, ActivityIndicator, 
  Animated, Modal 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { width, height } = Dimensions.get('window');

// --- 1. ГЛОБАЛЬНЫЙ КОНТЕКСТ (МОЗГ ПРИЛОЖЕНИЯ) ---
const AppContext = createContext();
const AppProvider = ({ children }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [currentSession, setCurrentSession] = useState(null); // Текущая запущенная сессия
  return (
    <AppContext.Provider value={{ isSubscribed, setIsSubscribed, currentSession, setCurrentSession }}>
      {children}
    </AppContext.Provider>
  );
};
const useAppContext = () => useContext(AppContext);

// --- 2. ЭКРАН ПЛЕЕРА (РАБОЧАЯ ПРАКТИКА) ---
function PlayerScreen({ navigation }) {
  const { currentSession, setCurrentSession } = useAppContext();
  const [timeLeft, setTimeLeft] = useState(600); // 10 минут в секундах
  const [isActive, setIsActive] = useState(true);
  
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      Alert.alert("Практика завершена", "Вы стали чуточку спокойнее.");
      navigation.goBack();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.neonSpot1} />
      <View style={styles.playerContainer}>
        <Text style={styles.playerTitle}>{currentSession?.title || 'Медитация'}</Text>
        <Text style={styles.playerSub}>Глубокое погружение • Hi-Res</Text>
        
        <View style={styles.timerCircle}>
          <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        </View>

        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.controlBtn} onPress={() => setIsActive(!isActive)}>
            <Text style={styles.controlBtnText}>{isActive ? 'ПАУЗА' : 'ИГРАТЬ'}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.controlBtn, { borderColor: '#ff3b3b' }]} 
            onPress={() => { setCurrentSession(null); navigation.goBack(); }}
          >
            <Text style={[styles.controlBtnText, { color: '#ff3b3b' }]}>СТОП</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// --- 3. ЭКРАН ПОДПИСКИ (PAYWALL) ---
function Paywall({ navigation }) {
  const { setIsSubscribed } = useAppContext();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.premiumContent}>
        <Text style={styles.brandText}>ZENPULSE</Text>
        <View style={styles.glassHeaderCard}>
          <Text style={styles.heroTitle}>Твой персональный{"\n"}путь к покою</Text>
        </View>
        
        <View style={styles.featuresContainer}>
          {['500+ сессий Hi-Res', 'AI-коуч 24/7', 'Режим глубокого сна'].map((f, i) => (
            <View key={i} style={styles.featureLine}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>{f}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.neonMainBtn}
          onPress={() => { setIsSubscribed(true); navigation.replace('Main'); }}
        >
          <Text style={styles.neonMainBtnText}>ПОПРОБОВАТЬ БЕСПЛАТНО</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Main')}>
          <Text style={styles.secondaryText}>Продолжить бесплатно</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- 4. ГЛАВНЫЙ ЭКРАН ---
function Main({ navigation }) {
  const { isSubscribed, setCurrentSession } = useAppContext();
  const meditations = [
    { id: '1', title: 'Утренний дзен', time: '10 мин', locked: false },
    { id: '2', title: 'Глубокий сон', time: '15 мин', locked: false },
    { id: '3', title: 'Анти-стресс', time: '12 мин', locked: true },
    { id: '4', title: 'Фокус и разум', time: '8 мин', locked: true },
  ];

  const startPractice = (item) => {
    if (item.locked && !isSubscribed) {
      navigation.navigate('Paywall');
    } else {
      setCurrentSession(item);
      navigation.navigate('Player');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.glassHeader}>
        <Text style={styles.greeting}>Медитации</Text>
        <Text style={styles.subGreeting}>{isSubscribed ? 'Premium доступ активен' : 'Бесплатная версия'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.gridContainer}>
          {meditations.map((item) => {
            const locked = item.locked && !isSubscribed;
            return (
              <TouchableOpacity 
                key={item.id} 
                onPress={() => startPractice(item)}
                style={[styles.glassCard, { borderColor: locked ? 'rgba(57, 255, 20, 0.1)' : 'rgba(57, 255, 20, 0.4)' }]}
              >
                <Text style={styles.cardEmoji}>{locked ? '🔒' : '🧘'}</Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardTime}>{item.time}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.floatingAiBtn} onPress={() => navigation.navigate('Mood')}>
        <Text style={styles.floatingAiText}>✨ Спросить AI-коуча</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// --- 5. МОДАЛКА AI ---
function MoodModal({ navigation }) {
  const { setCurrentSession } = useAppContext();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState('');

  const generateAdvice = (mood) => {
    setLoading(true);
    setTimeout(() => {
      const db = {
        '😊': 'Ваша энергия на высоте! Рекомендую практику "Дзен-утро" для продуктивности.',
        '😐': 'Баланс важен. Попробуйте "Фокус и разум" для ясности.',
        '🤯': 'Вижу стресс. Рекомендую немедленно начать "Анти-стресс".'
      };
      setAdvice(db[mood]);
      setLoading(false);
      setStep(2);
    }, 1200);
  };

  return (
    <View style={styles.modalBackdrop}>
      <View style={styles.glassModal}>
        {step === 1 ? (
          <>
            <Text style={styles.modalTitle}>Как ваши дела?</Text>
            <View style={styles.emojiRow}>
              {['😊', '😐', '🤯'].map(e => (
                <TouchableOpacity key={e} onPress={() => generateAdvice(e)} style={styles.emojiBtn}>
                  <Text style={{fontSize: 35}}>{e}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {loading && <ActivityIndicator color="#39FF14" style={{marginTop: 20}} />}
          </>
        ) : (
          <View style={{alignItems: 'center'}}>
            <Text style={styles.aiResultText}>{advice}</Text>
            <TouchableOpacity 
              onPress={() => {
                setCurrentSession({ title: "AI Рекомендация", time: "10 мин" });
                navigation.navigate('Player');
              }} 
              style={styles.neonBtn}
            >
              <Text style={styles.neonBtnText}>НАЧАТЬ ПРАКТИКУ</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

// --- 6. НАВИГАЦИЯ ---
const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Paywall" component={Paywall} />
          <Stack.Screen name="Main" component={Main} />
          <Stack.Screen name="Player" component={PlayerScreen} />
          <Stack.Screen name="Mood" component={MoodModal} options={{ presentation: 'transparentModal' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

// --- 7. ПРЕМИАЛЬНЫЕ СТИЛИ (НЕОН + СТЕКЛО) ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050505' },
  neonSpot1: { position: 'absolute', top: -50, left: -50, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(57, 255, 20, 0.15)', filter: 'blur(50px)' },
  
  premiumContent: { flex: 1, padding: 30, justifyContent: 'center', alignItems: 'center' },
  brandText: { color: '#39FF14', fontWeight: 'bold', letterSpacing: 6, fontSize: 18, marginBottom: 20 },
  glassHeaderCard: { backgroundColor: 'rgba(255,255,255,0.03)', padding: 25, borderRadius: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 30 },
  heroTitle: { color: '#fff', fontSize: 30, fontWeight: 'bold', textAlign: 'center' },
  
  featuresContainer: { marginBottom: 30, width: '100%' },
  featureLine: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, backgroundColor: 'rgba(255,255,255,0.02)', padding: 12, borderRadius: 15 },
  featureIcon: { color: '#39FF14', marginRight: 15, fontWeight: 'bold' },
  featureText: { color: '#fff' },

  neonMainBtn: { backgroundColor: '#39FF14', width: '100%', height: 65, borderRadius: 22, justifyContent: 'center', alignItems: 'center', shadowColor: '#39FF14', shadowRadius: 15, shadowOpacity: 0.4 },
  neonMainBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  secondaryText: { color: '#64748B', marginTop: 20 },

  glassHeader: { padding: 25, paddingTop: 40, borderBottomWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  greeting: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  subGreeting: { color: '#39FF14', fontSize: 14, marginTop: 4 },

  scrollContent: { padding: 20, paddingBottom: 120 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  glassCard: { width: (width - 60) / 2, height: 160, backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 25, padding: 20, marginBottom: 15, borderWidth: 1, justifyContent: 'space-between' },
  cardEmoji: { fontSize: 24 },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cardTime: { color: '#64748B', fontSize: 12 },

  floatingAiBtn: { position: 'absolute', bottom: 30, left: 20, right: 20, height: 65, backgroundColor: '#000', borderRadius: 25, borderWidth: 2, borderColor: '#39FF14', justifyContent: 'center', alignItems: 'center' },
  floatingAiText: { color: '#39FF14', fontWeight: 'bold' },

  playerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  playerTitle: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  playerSub: { color: '#39FF14', marginTop: 10 },
  timerCircle: { width: 220, height: 220, borderRadius: 110, borderWidth: 4, borderColor: '#39FF14', justifyContent: 'center', alignItems: 'center', marginVertical: 50, shadowColor: '#39FF14', shadowRadius: 20, shadowOpacity: 0.3 },
  timerText: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  controlsRow: { flexDirection: 'row', gap: 20 },
  controlBtn: { paddingVertical: 15, paddingHorizontal: 30, borderRadius: 15, borderWidth: 1, borderColor: '#39FF14' },
  controlBtnText: { color: '#39FF14', fontWeight: 'bold' },

  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', padding: 20 },
  glassModal: { backgroundColor: '#111', padding: 35, borderRadius: 40, borderWidth: 1, borderColor: 'rgba(57, 255, 20, 0.3)', alignItems: 'center' },
  modalTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  emojiRow: { flexDirection: 'row', gap: 15 },
  emojiBtn: { backgroundColor: 'rgba(255,255,255,0.05)', padding: 15, borderRadius: 20 },
  aiResultText: { color: '#39FF14', fontSize: 18, textAlign: 'center', lineHeight: 28 },
  neonBtn: { backgroundColor: '#39FF14', marginTop: 30, paddingVertical: 15, paddingHorizontal: 40, borderRadius: 15 },
  neonBtnText: { color: '#000', fontWeight: 'bold' }
});