import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

const PROMPTS = {
  '😊': "Твоё сердце сегодня открыто для новых возможностей. Начни день с улыбки самому себе.",
  '😐': "Тишина внутри — залог продуктивного дня. Просто дыши и наблюдай за миром.",
  '🤯': "Даже самый сильный шторм заканчивается штилем. Твоё спокойствие уже внутри тебя."
};

export default function MoodModal({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const generate = (e) => {
    setLoading(true);
    setTimeout(() => {
      setResult(PROMPTS[e]);
      setLoading(false);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.modal}>
        {!result ? (
          <>
            <Text style={styles.title}>Как ты сейчас?</Text>
            <View style={styles.grid}>
              {['😊', '😐', '🤯'].map(e => (
                <TouchableOpacity key={e} onPress={() => generate(e)} style={styles.emojiBtn}>
                  <Text style={{fontSize: 40}}>{e}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {loading && <ActivityIndicator color="#818CF8" style={{marginTop: 20}} />}
          </>
        ) : (
          <View>
            <Text style={styles.result}>"{result}"</Text>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>ПОНЯТНО</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'rgba(15,23,42,0.95)', justifyContent: 'center', padding: 24 },
  modal: { backgroundColor: '#1E293B', padding: 32, borderRadius: 32, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 32 },
  grid: { flexDirection: 'row', gap: 16 },
  emojiBtn: { backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 20 },
  result: { color: '#F8FAFC', fontSize: 20, textAlign: 'center', fontStyle: 'italic', lineHeight: 32 },
  closeBtn: { backgroundColor: '#6366F1', marginTop: 32, paddingVertical: 16, paddingHorizontal: 48, borderRadius: 16 },
  closeBtnText: { color: '#fff', fontWeight: 'bold' }
});