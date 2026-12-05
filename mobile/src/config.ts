import { Platform } from 'react-native'

// No emulador Android, "localhost" é o próprio emulador; 10.0.2.2 aponta para o computador
const defaultUrl = Platform.OS === 'android' ? 'http://10.0.2.2:8080' : 'http://localhost:8080'

// Variáveis EXPO_PUBLIC_* vêm do arquivo mobile/.env
export const API_URL = `${process.env.EXPO_PUBLIC_API_URL ?? defaultUrl}/api/tasks`
