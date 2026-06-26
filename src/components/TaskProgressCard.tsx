import { colors, globalStyles } from '@/styles/global';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

type TaskProgressCardProps = {
  completedCount: number;
  totalCount: number;
};

export default function TaskProgressCard({
  completedCount,
  totalCount,
}: TaskProgressCardProps) {
  const percentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <View style={[globalStyles.cardShadow, styles.shadowWrapper]}>
      <View style={styles.card}>
        <View style={[globalStyles.header, styles.header]}>
          <Text style={styles.label}>PROGRESS</Text>
          <Text style={[globalStyles.bodySemibold, styles.percentage]}>{percentage}%</Text>
        </View>

        <View style={styles.track}>
          {percentage > 0 && (
            <LinearGradient
              colors={colors.primaryButtonGradient as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.fill, { width: `${percentage}%` }]}
            />
          )}
        </View>

        <Text style={styles.summary}>
          {completedCount} of {totalCount} tasks complete
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrapper: {
    marginTop: 12,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.cardBackground,
    padding: 16,
  },
  header: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: colors.textSecondary,
  },
  percentage: {
    color: colors.primaryButtonGradient[1],
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F0F0F7',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
  summary: {
    fontSize: 14,
    color: colors.textPrimary,
    marginTop: 12,
  },
});
