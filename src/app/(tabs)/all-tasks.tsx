import MicroGridComponent from '@/components/MicroGridComponent';
import { deleteTasks, getTasks, Task } from '@/storage/tasks';
import { colors, getListScrollPadding, globalStyles } from '@/styles/global';
import { formatTasksForShare } from '@/utils/taskFormatters';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type StatusFilter = 'ALL' | 'PENDING' | 'COMPLETED';

type FilterChipProps = {
  label: string;
  count: number;
  active: boolean;
  onPress: () => void;
};

function FilterChip({ label, count, active, onPress }: FilterChipProps) {
  return (
    <Pressable
      style={[globalStyles.chip, styles.filterChip, active && globalStyles.chipActive]}
      onPress={onPress}
    >
      <Text style={[globalStyles.chipText, active && globalStyles.chipTextActive]}>
        {label}
      </Text>
      <View style={[styles.filterBadge, active && styles.filterBadgeActive]}>
        <Text style={[styles.filterBadgeText, active && styles.filterBadgeTextActive]}>
          {count}
        </Text>
      </View>
    </Pressable>
  );
}

export default function AllTasksScreen() {
  const insets = useSafeAreaInsets();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const loadTasks = async () => {
    const storedTasks = await getTasks();
    setTasks(storedTasks);
  };

  const exitSelectionMode = () => {
    setSelectionMode(false);
    setSelectedIds(new Set());
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const pendingCount = tasks.filter((task) => task.status === 'PENDING').length;
  const completedCount = tasks.filter((task) => task.status === 'COMPLETED').length;

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch = query === '' || task.title.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'ALL' || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchQuery, statusFilter]);

  const filteredTaskIds = useMemo(
    () => filteredTasks.map((task) => task.id),
    [filteredTasks]
  );

  const allFilteredSelected =
    filteredTaskIds.length > 0 && filteredTaskIds.every((id) => selectedIds.has(id));

  const hasSelection = selectedIds.size > 0;

  const handleEnterSelectionMode = (taskId: string) => {
    setSelectionMode(true);
    setSelectedIds(new Set([taskId]));
  };

  const handleSelectToggle = (taskId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (allFilteredSelected) {
      setSelectedIds((current) => {
        const next = new Set(current);
        filteredTaskIds.forEach((id) => next.delete(id));
        return next;
      });
      return;
    }

    setSelectedIds((current) => {
      const next = new Set(current);
      filteredTaskIds.forEach((id) => next.add(id));
      return next;
    });
    setSelectionMode(true);
  };

  const handleDeleteSelected = () => {
    if (!hasSelection) return;

    const count = selectedIds.size;
    Alert.alert(
      'Delete Tasks',
      `Delete ${count} selected task${count === 1 ? '' : 's'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteTasks([...selectedIds]);
            exitSelectionMode();
            loadTasks();
          },
        },
      ]
    );
  };

  const handleShareSelected = async () => {
    if (!hasSelection) return;

    const selectedTasks = tasks.filter((task) => selectedIds.has(task.id));
    const message = formatTasksForShare(selectedTasks);

    try {
      await Share.share({ message });
    } catch {
      Alert.alert('Share failed', 'Please try again later');
    }
  };

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={{ paddingBottom: getListScrollPadding(insets.bottom) }}
    >
      <View style={globalStyles.screenHeader}>
        <Text style={globalStyles.title}>All Tasks</Text>
        {tasks.length > 0 && (
          <View style={styles.headerActions}>
            <Pressable
              style={[styles.shareButton, !hasSelection && globalStyles.buttonDisabled]}
              onPress={handleShareSelected}
              disabled={!hasSelection}
              accessibilityLabel="Share selected tasks"
            >
              <Ionicons
                name="share-outline"
                size={20}
                color={hasSelection ? colors.purple : colors.textSecondary}
              />
            </Pressable>
            <Pressable
              style={[
                styles.headerDeleteButton,
                globalStyles.dangerOutlineButton,
                !hasSelection && globalStyles.buttonDisabled,
              ]}
              onPress={handleDeleteSelected}
              disabled={!hasSelection}
            >
              <Text
                style={[
                  globalStyles.dangerOutlineButtonText,
                  !hasSelection && globalStyles.buttonTextDisabled,
                ]}
              >
                Delete
              </Text>
            </Pressable>
          </View>
        )}
      </View>

      {tasks.length > 0 && (
        <>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by title..."
              placeholderTextColor={colors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <View style={styles.filterRow}>
            <FilterChip
              label="All"
              count={tasks.length}
              active={statusFilter === 'ALL'}
              onPress={() => setStatusFilter('ALL')}
            />
            <FilterChip
              label="Pending"
              count={pendingCount}
              active={statusFilter === 'PENDING'}
              onPress={() => setStatusFilter('PENDING')}
            />
            <FilterChip
              label="Completed"
              count={completedCount}
              active={statusFilter === 'COMPLETED'}
              onPress={() => setStatusFilter('COMPLETED')}
            />
          </View>

          {selectionMode && filteredTasks.length > 0 && (
            <View style={styles.selectAllRow}>
              <Pressable style={styles.selectAllTouchable} onPress={handleSelectAll}>
                <Ionicons
                  name={allFilteredSelected ? 'checkmark-circle' : 'ellipse-outline'}
                  size={22}
                  color={allFilteredSelected ? colors.purple : colors.textSecondary}
                />
                <Text style={styles.selectAllText}>Select All</Text>
              </Pressable>
              <Pressable onPress={exitSelectionMode} hitSlop={8}>
                <Text style={globalStyles.linkText}>Cancel</Text>
              </Pressable>
            </View>
          )}
        </>
      )}

      {tasks.length === 0 ? (
        <View style={globalStyles.emptyState}>
          <Text style={globalStyles.emptyTitle}>🎉 You have no tasks !</Text>
          <Text style={globalStyles.emptySubtitle}>Enjoy this rare moment of peace</Text>
        </View>
      ) : filteredTasks.length === 0 ? (
        <View style={globalStyles.emptyState}>
          <Text style={globalStyles.emptyTitle}>No tasks found</Text>
          <Text style={globalStyles.emptySubtitle}>Try a different search or filter</Text>
        </View>
      ) : (
        <MicroGridComponent
          tasks={filteredTasks}
          selectionMode={selectionMode}
          selectedIds={selectedIds}
          onEnterSelectionMode={handleEnterSelectionMode}
          onSelectToggle={handleSelectToggle}
          onTasksChange={loadTasks}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shareButton: {
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.purple,
    borderRadius: 20,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerDeleteButton: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
    padding: 0,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  filterBadge: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    minWidth: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  filterBadgeActive: {
    backgroundColor: '#4F46E5',
  },
  filterBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.label,
  },
  filterBadgeTextActive: {
    color: colors.white,
  },
  selectAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  selectAllTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  selectAllText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
