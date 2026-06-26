import DateComponent from '@/components/DateComponent';
import { addTask } from '@/storage/tasks';
import { colors, getListScrollPadding, globalStyles } from '@/styles/global';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TaskStatus = 'PENDING' | 'COMPLETED';

const BLANK_FIELD_ERROR = 'This field should not be blank.';

const getRequiredFieldError = (value: string) =>
  value.trim() ? '' : BLANK_FIELD_ERROR;

export default function AddTaskScreen() {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('PENDING');
  const [date] = useState(() => new Date());
  const [titleError, setTitleError] = useState('');
  const [descriptionError, setDescriptionError] = useState('');

  const handleAddTask = async () => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const newTitleError = getRequiredFieldError(title);
    const newDescriptionError = getRequiredFieldError(description);

    setTitleError(newTitleError);
    setDescriptionError(newDescriptionError);

    if (newTitleError || newDescriptionError) {
      return;
    }

    await addTask({
      title: trimmedTitle,
      description: trimmedDescription,
      status,
      date,
      id: Date.now().toString(),
    });

    setTitle('');
    setDescription('');
    setStatus('PENDING');
    setTitleError('');
    setDescriptionError('');
    Alert.alert('Success', 'Task added successfully');
    router.push('/all-tasks');
  };

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={{ paddingBottom: getListScrollPadding(insets.bottom) }}
    >
      <Text style={globalStyles.title}>Add Task</Text>

      <Text style={globalStyles.formLabel}>Title</Text>
      <TextInput
        style={[
          globalStyles.input,
          styles.fieldInput,
          !titleError && styles.fieldSpacing,
          titleError && globalStyles.inputError,
        ]}
        placeholder="What needs to be done?"
        placeholderTextColor={colors.textSecondary}
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (titleError) setTitleError('');
        }}
      />
      {titleError ? <Text style={globalStyles.errorText}>{titleError}</Text> : null}

      <Text style={globalStyles.formLabel}>Description</Text>
      <TextInput
        style={[
          globalStyles.input,
          styles.fieldInput,
          styles.descriptionInput,
          !descriptionError && styles.fieldSpacing,
          descriptionError && globalStyles.inputError,
        ]}
        placeholder="Short description..."
        placeholderTextColor={colors.textSecondary}
        value={description}
        onChangeText={(text) => {
          setDescription(text);
          if (descriptionError) setDescriptionError('');
        }}
        multiline
        textAlignVertical="top"
      />
      {descriptionError ? <Text style={globalStyles.errorText}>{descriptionError}</Text> : null}

      <Text style={globalStyles.formLabel}>Status</Text>
      <View style={styles.statusRow}>
        <Pressable
          style={[globalStyles.chip, styles.statusButton, status === 'PENDING' && globalStyles.chipActive]}
          onPress={() => setStatus('PENDING')}
        >
          <Text style={[globalStyles.chipText, styles.statusButtonText, status === 'PENDING' && globalStyles.chipTextActive]}>
            Pending
          </Text>
        </Pressable>
        <Pressable
          style={[globalStyles.chip, styles.statusButton, status === 'COMPLETED' && globalStyles.chipActive]}
          onPress={() => setStatus('COMPLETED')}
        >
          <Text style={[globalStyles.chipText, styles.statusButtonText, status === 'COMPLETED' && globalStyles.chipTextActive]}>
            Completed
          </Text>
        </Pressable>
      </View>

      <DateComponent date={date} />
      
      <Pressable style={[globalStyles.primaryButton, styles.createButton]} onPress={handleAddTask}>
        <Text style={globalStyles.primaryButtonText}>+ Create Task</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fieldInput: {
    marginBottom: 0,
  },
  fieldSpacing: {
    marginBottom: 20,
  },
  descriptionInput: {
    minHeight: 100,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statusButton: {
    flex: 1,
    borderRadius: 24,
    paddingVertical: 12,
  },
  statusButtonText: {
    fontSize: 15,
  },
  createButton: {
    marginTop: 8,
  },
});
