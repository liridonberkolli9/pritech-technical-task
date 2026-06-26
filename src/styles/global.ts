import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F3F4F6',
  cardBackground: '#FFFFFF',
  textPrimary: '#0c0c0e',
  textSecondary: '#9CA3AF',
  label: '#6B7280',
  border: '#E5E7EB',
  purple: '#635BFF',
  purpleLight: '#EEECFF',
  white: '#FFFFFF',
  completed: '#3ECDB4',
  completedLight: '#E6FAF6',
  uncompleted: '#f43f5e',
  uncompletedLight: '#fff1f2',
  alert: '#f43f5e',
  primaryButtonGradient: ['#3ECDB4', '#6B52E8'],
  dateFieldBackground: '#ECEEF2',
  pendingGray: '#E8EAF0',
  pendingGrayText: '#1E293B',
  shadow: '#000000',
};

export const TAB_BAR_HEIGHT = 56;
export const LIST_SCROLL_EXTRA_PADDING = 24;

export function getListScrollPadding(bottomInset = 0) {
  return bottomInset + TAB_BAR_HEIGHT + LIST_SCROLL_EXTRA_PADDING;
}

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 1,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  screenHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 20,
  },
  inputError: {
    borderColor: colors.uncompleted,
  },
  formLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: colors.label,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  cardShadow: {
    borderRadius: 16,
    backgroundColor: colors.cardBackground,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  bodySemibold: {
    fontSize: 14,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 12,
    color: colors.uncompleted,
    marginTop: 6,
    marginBottom: 16,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.purple,
  },
  emptyState: {
    borderRadius: 16,
    backgroundColor: colors.cardBackground,
    padding: 32,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: colors.purple,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
  },
  dangerOutlineButton: {
    backgroundColor: colors.uncompletedLight,
    borderWidth: 1,
    borderColor: colors.uncompleted,
  },
  dangerOutlineButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.uncompleted,
  },
  buttonDisabled: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    opacity: 0.7,
  },
  buttonTextDisabled: {
    color: colors.textSecondary,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: colors.purple,
    borderColor: colors.purple,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.label,
  },
  chipTextActive: {
    color: colors.white,
  },
});
