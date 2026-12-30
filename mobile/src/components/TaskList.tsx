import { ClipboardList } from 'lucide-react-native'
import type { ReactElement } from 'react'
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native'
import { colors, spacing } from '../styles/theme'
import type { Task } from '../types/task'
import { TaskItem, type TaskActions } from './TaskItem'

interface TaskListProps extends TaskActions {
  tasks: Task[]
  loading: boolean
  onRefresh: () => void
  /** Conteúdo que rola junto, acima da lista. */
  header: ReactElement
}

export function TaskList({ tasks, loading, onRefresh, header, ...actions }: TaskListProps) {
  const completed = tasks.filter((task) => task.completed).length

  return (
    // A FlatList só desenha os itens visíveis na tela
    <FlatList
      data={tasks}
      keyExtractor={(task) => String(task.id)}
      renderItem={({ item }) => <TaskItem task={item} {...actions} />}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      refreshControl={<RefreshControl refreshing={false} onRefresh={onRefresh} />}
      ListHeaderComponent={
        <>
          {header}
          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Suas tarefas ({tasks.length})</Text>
            <Text style={styles.muted}>{completed} {completed === 1 ? 'concluída' : 'concluídas'}</Text>
          </View>
        </>
      }
      ListEmptyComponent={
        loading ? (
          <ActivityIndicator size="large" color={colors.primary} accessibilityLabel="Carregando tarefas" />
        ) : (
          <View style={styles.empty}>
            <ClipboardList size={48} color={colors.border} />
            <Text style={styles.summaryTitle}>Nenhuma tarefa encontrada</Text>
            <Text style={styles.muted}>Adicione sua primeira tarefa acima!</Text>
          </View>
        )
      }
    />
  )
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  summaryTitle: { fontSize: 18, fontWeight: '600', color: colors.text },
  muted: { fontSize: 14, color: colors.textMuted },
  empty: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xl },
})
