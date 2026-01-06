import React, { useEffect, useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet, ScrollView, Alert } from 'react-native';
import { initDB, getNotes, addNote, updateNote, deleteNote } from '../databases/database.js';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState('');
  const [editText, setEditText] = useState('');
  const [deleteId, setDeleteId] = useState('');

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    await initDB();
    const data = await getNotes();
    setNotes(data);
  };

  const add = async () => {
    if (text === '') {
      Alert.alert('Erreur', 'Entrez une note');
      return;
    }
    await addNote(text);
    setText('');
    loadNotes();
  };

  const update = async () => {
    const id = parseInt(editId);
    if (isNaN(id)) {
      Alert.alert('Erreur', 'ID invalide');
      return;
    }
    if (editText === '') {
      Alert.alert('Erreur', 'Entrez le texte');
      return;
    }
    await updateNote(id, editText);
    setEditId('');
    setEditText('');
    loadNotes();
  };

  const remove = async () => {
    const id = parseInt(deleteId);
    if (isNaN(id)) {
      Alert.alert('Erreur', 'ID invalide');
      return;
    }
    await deleteNote(id);
    setDeleteId('');
    loadNotes();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Liste des notes</Text>

      {notes.map(note => (
        <View key={note.id} style={styles.note}>
          <Text>#{note.id} - {note.text}</Text>
        </View>
      ))}

      <View style={styles.section}>
        <Text>Ajouter une note</Text>
        <TextInput
          style={styles.input}
          placeholder="Type your note"
          value={text}
          onChangeText={setText}
          multiline
        />
        <Button title="Ajouter" onPress={add} />
      </View>

      <View style={styles.section}>
        <Text>Modifier une note</Text>
        <TextInput
          style={styles.input}
          placeholder="ID"
          value={editId}
          onChangeText={setEditId}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Nouveau texte"
          value={editText}
          onChangeText={setEditText}
          multiline
        />
        <Button title="Modifier" onPress={update} />
      </View>

      <View style={styles.section}>
        <Text>Supprimer une note</Text>
        <TextInput
          style={styles.input}
          placeholder="ID"
          value={deleteId}
          onChangeText={setDeleteId}
          keyboardType="numeric"
        />
        <Button title="Supprimer" onPress={remove} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  note: {
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#f0f0f0',
  },
  section: {
    marginTop: 20,
    padding: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    marginTop: 10,
    backgroundColor: '#fff',
  },
});
