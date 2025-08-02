import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { signInAnonymously } from 'firebase/auth';
import { auth, db } from '../firebase';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');

  const handleLogin = async () => {
    if (!username.trim()) return;

    try {
      const userCredential = await signInAnonymously(auth);
      const uid = userCredential.user.uid;

      await setDoc(doc(db, 'users', uid), {
        username,
        avatar: `https://api.dicebear.com/7.x/personas/svg?seed=${username}`,
        isOnline: true,
        lastSeen: serverTimestamp()
      });

      navigation.replace('Home', { uid, username });
    } catch (err) {
      console.error('❌ Connexion échouée :', err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue 👋</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez votre pseudo"
        value={username}
        onChangeText={setUsername}
      />
      <Button title="Entrer" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 40, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
});
