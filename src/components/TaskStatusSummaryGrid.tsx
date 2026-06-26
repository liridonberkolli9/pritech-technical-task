import { Task } from '@/storage/tasks';
import { StyleSheet, View } from 'react-native';
import TaskStatusSummaryCard from './TaskStatusSummaryCard';

type TaskStatusSummaryGridProps = {
  tasks: Task[];
};

export default function TaskStatusSummaryGrid({ tasks }: TaskStatusSummaryGridProps) {
  const completedCount = tasks.filter((task) => task.status === 'COMPLETED').length;
  const pendingCount = tasks.filter((task) => task.status === 'PENDING').length;

  return (
    <View style={styles.grid}>
      <TaskStatusSummaryCard status="COMPLETED" numberOfTasks={completedCount} />
      <TaskStatusSummaryCard status="PENDING" numberOfTasks={pendingCount} />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'column',
  },
});
