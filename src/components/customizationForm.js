import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export const CustomizationForm = ({ onSubmit, onCancel }) => {
  const [prompt, setPrompt] = useState('');
  const [referenceImage, setReferenceImage] = useState(null);

  const pickReferenceImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets) {
      setReferenceImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>✨ ¿Cómo quieres tu look?</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Ej: Corte Bob moderno con puntas de color castaño..."
        placeholderTextColor="#999"
        value={prompt}
        onChangeText={setPrompt}
        multiline
        numberOfLines={3}
      />
      
      <Text style={styles.orText}>— O TAMBIÉN —</Text>
      
      <TouchableOpacity style={styles.secondaryButton} onPress={pickReferenceImage}>
        <Text style={styles.secondaryButtonText}>
          {referenceImage ? "🔄 Cambiar Foto de Referencia" : "📸 Subir Foto de Referencia"}
        </Text>
      </TouchableOpacity>

      {referenceImage && (
        <Image source={{ uri: referenceImage }} style={styles.previewImage} />
      )}

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelButtonText}>Atrás</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.primaryButton, (!prompt && !referenceImage) && styles.disabledButton]} 
          onPress={() => onSubmit({ prompt, referenceImage })}
          disabled={!prompt && !referenceImage}
        >
          <Text style={styles.primaryButtonText}>Procesar Look con AI</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 450,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fafafa',
    textAlignVertical: 'top',
    height: 80,
  },
  orText: { textAlign: 'center', marginVertical: 12, fontSize: 12, fontWeight: '600', color: '#aaa', letterSpacing: 1 },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#8a2be2',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButtonText: { color: '#8a2be2', fontWeight: '600', fontSize: 14 },
  previewImage: { width: '100%', height: 150, borderRadius: 8, marginBottom: 16, resizeMode: 'cover' },
  buttonGroup: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginTop: 10 },
  cancelButton: { flex: 1, padding: 14, borderRadius: 8, backgroundColor: '#f0f0f0', alignItems: 'center' },
  cancelButtonText: { color: '#666', fontWeight: '600' },
  primaryButton: { flex: 2, padding: 14, borderRadius: 8, backgroundColor: '#8a2be2', alignItems: 'center' },
  disabledButton: { backgroundColor: '#cccccc' },
  primaryButtonText: { color: '#fff', fontWeight: '700' },
});