import { Task } from '@/storage/tasks';
import { colors, globalStyles } from '@/styles/global';
import { StyleSheet, Text, View } from 'react-native';

type TaskStatusSummaryCardProps = {
  status: Task['status'];
  numberOfTasks: number;
};

export default function TaskStatusSummaryCard({
  status,
  numberOfTasks,
}: TaskStatusSummaryCardProps) {
  const isCompleted = status === 'COMPLETED';
  const label = isCompleted ? 'COMPLETED' : 'PENDING';
  const accentColor = isCompleted ? colors.completed : colors.uncompleted;
  const accentLight = isCompleted ? colors.completedLight : colors.uncompletedLight;

  return (
    <View style={[globalStyles.cardShadow, styles.shadowWrapper]}>
      <View style={styles.card}>
        <View
          style={[
            styles.icon,
            {
              backgroundColor: accentLight,
              borderColor: accentColor,
              shadowColor: accentColor,
            },
          ]}
        />

        <View style={styles.content}>
          <Text style={styles.status}>{label}</Text>
          <Text style={styles.numberOfTasks}>{numberOfTasks}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrapper: {
    width: '100%',
    marginTop: 12,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 22,
    borderWidth: 2,
    marginRight: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  status: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
    color: colors.textSecondary,
  },
  numberOfTasks: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 2,
  },
});
