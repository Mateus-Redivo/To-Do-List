import { StatusBar } from 'expo-status-bar'
import { KeyboardAvoidingView, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { ErrorMessage } from './src/components/ErrorMessage'
import { TaskForm } from './src/components/TaskForm'
import { TaskHeader } from './src/components/TaskHeader'
import { TaskList } from './src/components/TaskList'
import { useTasks } from './src/hooks/useTasks'
import { colors, radius, spacing } from './src/styles/theme'

export default function App() {
  const { tasks, loading, error, clearError, refresh, createTask, updateTask, toggleTask, deleteTask } =
    useTasks()

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <StatusBar style="light" />
        <TaskHeader />

        {/* Evita que o teclado cubra os campos */}
        <KeyboardAvoidingView style={styles.body} behavior="padding">
          {error && <ErrorMessage message={error} onDismiss={clearError} />}

          <TaskList
            tasks={tasks}
            loading={loading}
            onRefresh={refresh}
            onUpdate={updateTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
            header={
              <View style={styles.newTask}>
                <TaskForm onSubmit={createTask} />
              </View>
            }
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.primary },
  body: { flex: 1, backgroundColor: colors.background },
  newTask: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
})
