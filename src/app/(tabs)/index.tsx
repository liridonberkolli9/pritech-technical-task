import TaskProgressCard from '@/components/TaskProgressCard';
import TaskStatusSummaryGrid from '@/components/TaskStatusSummaryGrid';
import { getTasks, Task } from '@/storage/tasks';
import { globalStyles } from '@/styles/global';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Text, View } from 'react-native';

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useFocusEffect(
    useCallback(() => {
      const loadTasks = async () => {
        const storedTasks = await getTasks();
        setTasks(storedTasks);
      };

      loadTasks();
    }, [])
  );

  const completedCount = tasks.filter((task) => task.status === 'COMPLETED').length;

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.sectionTitle}>OVERVIEW</Text>

      {tasks.length === 0 ? (
        <View style={globalStyles.emptyState}>
          <Text style={globalStyles.emptyTitle}>🚀 All clear for now </Text>
          <Text style={globalStyles.emptySubtitle}>Add a task to see your progress here</Text>
        </View>
      ) : (
        <>
          <Text style={globalStyles.title}>
            You have {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
          </Text>
          <TaskStatusSummaryGrid tasks={tasks} />
          <TaskProgressCard completedCount={completedCount} totalCount={tasks.length} />
        </>
      )}
    </View>
  );
}
