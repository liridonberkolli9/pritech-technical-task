import { Task } from '@/storage/tasks';
import { colors, globalStyles } from '@/styles/global';
import { formatTaskDate, formatTaskStatusLabel } from '@/utils/taskFormatters';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type MicroTaskStatusCardProps = {
  task: Task;
  expanded: boolean;
  selectionMode: boolean;
  isSelected: boolean;
  onToggle: () => void;
  onLongPress: () => void;
  onSelectToggle: () => void;
  onStatusChange: () => void;
  onDelete: () => void;
};

export default function MicroTaskStatusCard({
  task,
  expanded,
  selectionMode,
  isSelected,
  onToggle,
  onLongPress,
  onSelectToggle,
  onStatusChange,
  onDelete,
}: MicroTaskStatusCardProps) {
  const { status, title, description, date } = task;
  const formattedDate = formatTaskDate(date);
  const isCompleted = status === 'COMPLETED';
  const accentColor = isCompleted ? colors.completed : colors.uncompleted;
  const accentLight = isCompleted ? colors.completedLight : colors.uncompletedLight;
  const statusLabel = formatTaskStatusLabel(status);
  const statusActionLabel = isCompleted ? 'Mark as Pending' : 'Mark as Completed';

  const handlePress = () => {
    if (selectionMode) {
      onSelectToggle();
      return;
    }
    onToggle();
  };

  return (
    <View style={[globalStyles.cardShadow, styles.shadowWrapper, isSelected && styles.cardSelected]}>
      <Pressable
        onPress={handlePress}
        onLongPress={onLongPress}
        delayLongPress={400}
        style={[
          styles.card,
          expanded && !selectionMode && styles.cardExpanded,
          isSelected && styles.cardSelected,
        ]}
      >
        {selectionMode && (
          <View style={styles.selector}>
            <Ionicons
              name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
              size={22}
              color={isSelected ? colors.purple : colors.textSecondary}
            />
          </View>
        )}

        <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={expanded && !selectionMode ? undefined : 1}>
            {title}
          </Text>
          <Text
            style={styles.description}
            numberOfLines={expanded && !selectionMode ? undefined : 1}
            ellipsizeMode="tail"
          >
            {description}
          </Text>
          {expanded && !selectionMode && <Text style={styles.date}>{formattedDate}</Text>}
        </View>

        <View style={[styles.badge, { backgroundColor: accentLight }]}>
          <Text style={[styles.badgeText, { color: accentColor }]}>{statusLabel}</Text>
        </View>
      </Pressable>

      {expanded && !selectionMode && (
        <View style={styles.actions}>
          <Pressable
            style={[
              styles.actionButton,
              isCompleted ? styles.pendingActionButton : styles.completedActionButton,
            ]}
            onPress={onStatusChange}
          >
            <Ionicons
              name={isCompleted ? 'ellipse-outline' : 'checkmark-circle-outline'}
              size={18}
              color={isCompleted ? colors.pendingGrayText : colors.white}
            />
            <Text
              style={[
                globalStyles.bodySemibold,
                isCompleted ? styles.pendingActionButtonText : styles.completedActionButtonText,
              ]}
            >
              {statusActionLabel}
            </Text>
          </Pressable>
          <Pressable
            style={[styles.actionButton, globalStyles.dangerOutlineButton]}
            onPress={onDelete}
          >
            <Text style={globalStyles.dangerOutlineButtonText}>Delete Task</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrapper: {
    width: '100%',
    marginBottom: 12,
    overflow: 'hidden',
  },
  card: {
    backgroundColor: colors.cardBackground,
    paddingVertical: 16,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardExpanded: {
    alignItems: 'flex-start',
  },
  cardSelected: {
    backgroundColor: colors.purpleLight,
  },
  selector: {
    paddingLeft: 14,
    paddingRight: 4,
    justifyContent: 'center',
  },
  accentBar: {
    width: 5,
    alignSelf: 'stretch',
    minHeight: 52,
    borderRadius: 4,
    marginRight: 14,
    marginLeft: 4,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  date: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
  },
  badge: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 2,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingActionButton: {
    backgroundColor: colors.pendingGray,
  },
  pendingActionButtonText: {
    color: colors.pendingGrayText,
  },
  completedActionButton: {
    backgroundColor: colors.purple,
  },
  completedActionButtonText: {
    color: colors.white,
  },
});
