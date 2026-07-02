import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// Importación de componentes e infraestructura base
import { CustomizationForm } from '../components/customizationForm';
import { LoadingScreen } from '../components/loadingScreen';
import { validateFace } from '../services/faceValidation';
import { generateHairstyle } from '../services/aiLabTools';

export const MainScreen = () => {
  const [status, setStatus] = useState('idle'); // 'idle', 'validating', 'form', 'processing', 'result'
  const [userFace, setUserFace] = useState(null);
  const [finalResult, setFinalResult] = useState(null);

  // Manejador para seleccionar la imagen inicial de la cara
  const pickBaseImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1], // Forzamos un encuadre cuadrado ideal para rostros
      quality: 0.9,
    });

    if (!result.canceled && result.assets) {
      const selectedUri = result.assets[0].uri;
      
      // Iniciamos fase de validación
      setStatus('validating');
      const isValid = await validateFace(selectedUri);
      
      if (isValid) {
        setUserFace(selectedUri);
        setStatus('form');
      } else {
        alert("Error: No se pudo verificar un rostro válido en la imagen. Intenta con otra.");
        setStatus('idle');
      }
    }
  };

  // Manejador final que recopila todo y lo manda al mockup de la API
  const handleFormSubmit = async (options) => {
    setStatus('processing');
    
    try {
      const response = await generateHairstyle(userFace, options);
      if (response.success) {
        setFinalResult(response.resultImageUrl);
        setStatus('result');
      }
    } catch (error) {
      alert("Hubo un error procesando el cambio de estilo con la AI.");
      setStatus('form');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brandTitle}>GARRA BEAUTY</Text>

      {/* ESTADO IDLE: Subir Rostro Inicial */}
      {status === 'idle' && (
        <View style={styles.centerBox}>
          <Text style={styles.instructions}>Para comenzar, sube una foto clara de tu rostro:</Text>
          <TouchableOpacity style={styles.uploadCard} onPress={pickBaseImage}>
            <Text style={styles.uploadIcon}>👤</Text>
            <Text style={styles.uploadText}>Seleccionar Foto del Rostro</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ESTADO VALIDATING: Barra de carga de validación facial */}
      {status === 'validating' && (
        <LoadingScreen statusText="Analizando y validando estructura facial..." />
      )}

      {/* ESTADO FORM: Formulario de Prompt + Referencia */}
      {status === 'form' && (
        <View style={styles.centerBox}>
          <View style={styles.miniPreviewContainer}>
            <Image source={{ uri: userFace }} style={styles.miniFacePreview} />
            <Text style={styles.miniPreviewText}>✅ Rostro fijado correctamente</Text>
          </View>
          <CustomizationForm 
            onSubmit={handleFormSubmit} 
            onCancel={() => setStatus('idle')} 
          />
        </View>
      )}

      {/* ESTADO PROCESSING: Animación WIP de la AI modificando el pelo */}
      {status === 'processing' && (
        <LoadingScreen statusText="Diseñando tu nuevo peinado... ¡La AI está trabajando!" />
      )}

      {/* ESTADO RESULT: Resultado final renderizado */}
      {status === 'result' && (
        <View style={styles.centerBox}>
          <Text style={styles.resultTitle}>🎉 ¡Tu nuevo look está listo!</Text>
          <Image source={{ uri: finalResult }} style={styles.finalImage} />
          <TouchableOpacity style={styles.resetButton} onPress={() => setStatus('idle')}>
            <Text style={styles.resetButtonText}>Probar otro estilo</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    paddingTop: 40,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#8a2be2',
    letterSpacing: 2,
    marginBottom: 20,
  },
  centerBox: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  instructions: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  uploadCard: {
    width: '100%',
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
  },
  uploadIcon: { fontSize: 50, marginBottom: 10 },
  uploadText: { color: '#666', fontWeight: '600', fontSize: 16 },
  miniPreviewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f7ff',
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
    width: '100%',
    borderWidth: 1,
    borderColor: '#91d5ff',
  },
  miniFacePreview: { width: 45, height: 45, borderRadius: 25, marginRight: 12 },
  miniPreviewText: { color: '#0050b3', fontWeight: '600', fontSize: 14 },
  resultTitle: { fontSize: 20, fontWeight: '700', color: '#2e7d32', marginBottom: 15 },
  finalImage: { width: '100%', height: 350, borderRadius: 16, marginBottom: 20, resizeMode: 'cover' },
  resetButton: {
    backgroundColor: '#8a2be2',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  resetButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});