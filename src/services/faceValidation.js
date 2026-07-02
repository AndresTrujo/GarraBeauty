export const validateFace = async (imageUri) => {
  // TODO: Implementar lógica de MLKit o API externa
  // Por ahora, simulamos que siempre detecta un rostro válido
  return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
};