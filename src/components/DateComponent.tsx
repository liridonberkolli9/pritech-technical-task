import { colors, globalStyles } from '@/styles/global';
import { formatTaskDate } from '@/utils/taskFormatters';
import { StyleSheet, Text, View } from 'react-native';

type DateComponentProps = {
  date?: Date;
};

export default function DateComponent({ date = new Date() }: DateComponentProps) {
  const currentDate = formatTaskDate(date);

  return (
    <View>
      <Text style={globalStyles.formLabel}>Created Date</Text>
      <View style={styles.field}>
        <Text style={styles.dateText}>{currentDate}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    backgroundColor: colors.dateFieldBackground,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    opacity: 0.9,
  },
  dateText: {
    fontSize: 16,
    color: colors.label,
  },
});