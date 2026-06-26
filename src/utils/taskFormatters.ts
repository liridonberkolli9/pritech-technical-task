import { Task } from '@/storage/tasks';

export function parseTaskDate(date: Date | string): Date {
  return date instanceof Date ? date : new Date(date);
}

export function formatTaskDate(date: Date | string): string {
  return parseTaskDate(date).toLocaleDateString('en-GB', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatTaskStatusLabel(status: Task['status']): string {
  return status === 'COMPLETED' ? 'Completed' : 'Pending';
}

export function formatTaskForShare(task: Task): string {
  const formattedDate = formatTaskDate(task.date);
  const status = formatTaskStatusLabel(task.status);

  return `Title: '${task.title}',
          Description: '${task.description}',
          Created Date: '${formattedDate}',
          Status: '${status}'`;
}

export function formatTasksForShare(tasks: Task[]): string {
  return tasks.map(formatTaskForShare).join('\n\n');
}
