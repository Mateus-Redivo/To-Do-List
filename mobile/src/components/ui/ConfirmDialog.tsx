import { Trash2, X } from 'lucide-react-native'
import { Modal, StyleSheet, Text, View } from 'react-native'
import { colors, radius, spacing } from '../../styles/theme'
import { Button } from './Button'

interface ConfirmDialogProps {
  visible: boolean
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

/** Confirmação com a cara do app; funciona no Android, no iOS e no navegador. */
export function ConfirmDialog(props: ConfirmDialogProps) {
  const { visible, title, message, confirmLabel, onConfirm, onCancel } = props

  return (
    // onRequestClose é o botão voltar do Android
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.box} accessibilityViewIsModal>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Button icon={X} label="Cancelar" variant="secondary" onPress={onCancel} />
            <Button icon={Trash2} label={confirmLabel} variant="danger" onPress={onConfirm} />
          </View>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: 'rgba(17,24,39,0.5)',
  },
  box: {
    width: '100%',
    maxWidth: 384,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  title: { fontSize: 20, fontWeight: '600', color: colors.text },
  message: { marginTop: spacing.sm, fontSize: 15, color: colors.textMuted },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm, marginTop: spacing.xl },
})
