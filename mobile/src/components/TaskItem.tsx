import { Check, Pencil, Trash2, Undo2 } from 'lucide-react-native'
import { useState } from 'react'
import { Alert, Platform, StyleSheet, Text, View } from 'react-native'
import { colors, radius, spacing } from '../styles/theme'
import type { Task, TaskInput } from '../types/task'
import { TaskForm } from './TaskForm'
import { Button } from './ui/Button'

export interface TaskActions {
  onUpdate: (id: number, input: TaskInput) => Promise<boolean>
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function confirmRemoval(onConfirm: () => void) {
  const question = 'Tem certeza que deseja remover esta tarefa?'

  // O Alert com botões não funciona no navegador
  if (Platform.OS === 'web') {
    if (window.confirm(question)) onConfirm()
    return
  }

  Alert.alert('Confirmar exclusão', question, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Remover', style: 'destructive', onPress: onConfirm },
  ])
}

export function TaskItem({ task, onUpdate, onToggle, onDelete }: TaskActions & { task: Task }) {
  const [editing, setEditing] = useState(false)

  async function handleUpdate(input: TaskInput) {
    const saved = await onUpdate(task.id, input)
    if (saved) setEditing(false)
    return saved
  }

  if (editing) {
    return (
      <View style={styles.card}>
        <TaskForm
          initialValues={{ title: task.title, description: task.description ?? '' }}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      </View>
    )
  }

  return (
    <View style={[styles.card, task.completed && styles.completed]}>
      <Text style={[styles.title, task.completed && styles.titleCompleted]}>{task.title}</Text>
      {!!task.description && <Text style={styles.description}>{task.description}</Text>}

      <View style={styles.actions}>
        <Button icon={Pencil} label="Editar" variant="edit" iconOnly onPress={() => setEditing(true)} />
        <Button
          icon={task.completed ? Undo2 : Check}
          label={task.completed ? 'Desfazer conclusão' : 'Concluir'}
          variant={task.completed ? 'warning' : 'success'}
          iconOnly
          onPress={() => onToggle(task.id)}
        />
        <Button
          icon={Trash2}
          label="Remover"
          variant="danger"
          iconOnly
          onPress={() => confirmRemoval(() => onDelete(task.id))}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  completed: { backgroundColor: '#f0fdf4' },
  title: { fontSize: 17, fontWeight: '600', color: colors.text },
  titleCompleted: { color: colors.green, textDecorationLine: 'line-through' },
  description: { marginTop: spacing.xs, fontSize: 14, color: colors.textMuted },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm, marginTop: spacing.md },
})
