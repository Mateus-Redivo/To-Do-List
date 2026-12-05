import { Plus, Save, X } from 'lucide-react-native'
import { useState } from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'
import { colors, radius, spacing } from '../styles/theme'
import type { TaskInput } from '../types/task'
import { Button } from './ui/Button'

interface TaskFormProps {
  /** Devolve true se a tarefa foi salva. */
  onSubmit: (input: TaskInput) => Promise<boolean>
  initialValues?: TaskInput
  /** Quando informado, o formulário está no modo de edição. */
  onCancel?: () => void
}

const emptyTask: TaskInput = { title: '', description: '' }

/** Usado tanto para criar quanto para editar. */
export function TaskForm({ onSubmit, initialValues = emptyTask, onCancel }: TaskFormProps) {
  const [values, setValues] = useState(initialValues)
  const [saving, setSaving] = useState(false)
  const editing = onCancel !== undefined

  async function handleSubmit() {
    setSaving(true)
    const saved = await onSubmit(values)
    setSaving(false)
    if (saved && !editing) setValues(emptyTask)
  }

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Título</Text>
      <TextInput
        accessibilityLabel="Título"
        style={styles.input}
        placeholder="Digite o título da tarefa..."
        placeholderTextColor={colors.textMuted}
        maxLength={100}
        value={values.title}
        onChangeText={(title) => setValues({ ...values, title })}
        autoFocus={editing}
        editable={!saving}
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        accessibilityLabel="Descrição"
        style={[styles.input, styles.textarea]}
        placeholder="Adicione uma descrição (opcional)..."
        placeholderTextColor={colors.textMuted}
        maxLength={500}
        multiline
        value={values.description}
        onChangeText={(description) => setValues({ ...values, description })}
        editable={!saving}
      />

      <View style={styles.actions}>
        <Button
          icon={editing ? Save : Plus}
          label={saving ? 'Salvando...' : editing ? 'Salvar' : 'Adicionar tarefa'}
          onPress={handleSubmit}
          disabled={saving || !values.title.trim()}
          style={styles.submit}
        />
        {onCancel && (
          <Button icon={X} label="Cancelar" variant="secondary" onPress={onCancel} disabled={saving} />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  form: { gap: spacing.sm },
  label: { fontSize: 14, fontWeight: '500', color: colors.text },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    fontSize: 16,
    color: colors.text,
  },
  textarea: { minHeight: 80, textAlignVertical: 'top' },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  submit: { flex: 1 },
})
