import { CircleAlert, X } from 'lucide-react-native'
import { StyleSheet, Text, View } from 'react-native'
import { colors, radius, spacing } from '../styles/theme'
import { Button } from './ui/Button'

interface ErrorMessageProps {
  message: string
  onDismiss: () => void
}

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  return (
    <View style={styles.box} accessibilityRole="alert">
      <CircleAlert size={20} color={colors.red} />
      <Text style={styles.text}>{message}</Text>
      <Button icon={X} label="Fechar mensagem de erro" variant="danger" iconOnly onPress={onDismiss} />
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.redSoft,
    borderRadius: radius.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    paddingLeft: spacing.md,
  },
  text: { flex: 1, color: colors.red, paddingVertical: spacing.sm },
})
