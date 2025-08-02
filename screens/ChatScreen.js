import React, { useEffect, useState } from 'react';
import { View, TextInput, FlatList, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { db } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { Ionicons } from '@expo/vector-icons';

export default function ChatScreen({ route }) {
  const { uid, username } = route.params;
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  const handleSend = async () => {
    if (text.trim() === '') return;

    try {
      await addDoc(collection(db, 'messages'), {
        text,
        createdAt: serverTimestamp(),
        uid,
        username,
        avatar: `https://api.dicebear.com/7.x/personas/svg?seed=${username}`,
      });
      setText('');
    } catch (error) {
      console.error('❌ Erreur lors de l’envoi :', error);
    }
  };

  const renderMessage = ({ item }) => {
    const isOwnMessage = item.uid === uid;

    return (
      <View style={[styles.messageContainer, isOwnMessage ? styles.myMessage : styles.otherMessage]}>
        {!isOwnMessage && (
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
        )}
        <View style={[styles.messageBubble, isOwnMessage && { backgroundColor: '#DCF8C6' }]}>
          {!isOwnMessage && <Text style={styles.username}>{item.username}</Text>}
          <Text>{item.text}</Text>
          {item.createdAt?.seconds && (
            <Text style={styles.time}>
              {new Date(item.createdAt.seconds * 1000).toLocaleTimeString()}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        inverted
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Tapez votre message..."
        />
        <TouchableOpacity onPress={handleSend}>
          <Ionicons name="send" size={28} color="#007AFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20, backgroundColor: '#fff' },
  messageContainer: {
    flexDirection: 'row',
    marginVertical: 5,
    alignItems: 'flex-end',
    paddingHorizontal: 10
  },
  myMessage: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  otherMessage: {
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  messageBubble: {
    backgroundColor: '#eee',
    borderRadius: 12,
    padding: 10,
    maxWidth: '70%',
  },
  username: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333'
  },
  time: {
    fontSize: 10,
    color: '#888',
    marginTop: 4,
    textAlign: 'right'
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  input: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
  },
});
