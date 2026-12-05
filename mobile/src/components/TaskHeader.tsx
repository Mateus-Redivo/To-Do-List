import { StyleSheet, Text, View } from 'react-native'
import { colors, spacing } from '../styles/theme'

export function TaskHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Lista de Tarefas</Text>
      <Text style={styles.subtitle}>Organize suas atividades de forma simples e eficiente</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.primary, padding: spacing.lg },
  title: { fontSize: 24, fontWeight: '700', color: colors.surface },
  subtitle: { marginTop: spacing.xs, fontSize: 14, color: colors.surface },
})
