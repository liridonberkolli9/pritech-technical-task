import { deleteTask, Task, updateTaskStatus } from '@/storage/tasks';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import MicroTaskStatusCard from './MicroTaskStatusCard';

type MicroGridComponentProps = {
  tasks?: Task[];
  selectionMode: boolean;
  selectedIds: Set<string>;
  onEnterSelectionMode: (taskId: string) => void;
  onSelectToggle: (taskId: string) => void;
  onTasksChange: () => void;
};

export default function MicroGridComponent({
  tasks = [],
  selectionMode,
  selectedIds,
  onEnterSelectionMode,
  onSelectToggle,
  onTasksChange,
}: MicroGridComponentProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (selectionMode) {
      setExpandedId(null);
    }
  }, [selectionMode]);

  const handleToggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  const handleStatusChange = async (task: Task) => {
    const newStatus = task.status === 'PENDING' ? 'COMPLETED' : 'PENDING';
    await updateTaskStatus(task.id, newStatus);
    setExpandedId(null);
    onTasksChange();
  };

  const handleDelete = (task: Task) => {
    Alert.alert('Delete Task', `Delete "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteTask(task.id);
          setExpandedId(null);
          onTasksChange();
        },
      },
    ]);
  };

  return (
    <View style={styles.grid}>
      {tasks.map((task) => (
        <MicroTaskStatusCard
          key={task.id}
          task={task}
          expanded={expandedId === task.id}
          selectionMode={selectionMode}
          isSelected={selectedIds.has(task.id)}
          onToggle={() => handleToggle(task.id)}
          onLongPress={() => onEnterSelectionMode(task.id)}
          onSelectToggle={() => onSelectToggle(task.id)}
          onStatusChange={() => handleStatusChange(task)}
          onDelete={() => handleDelete(task)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'column',
  },
});
