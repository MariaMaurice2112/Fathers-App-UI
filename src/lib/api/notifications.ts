import { invokeFunction } from './invoke';
import { mapAppEvents } from './mappers';
import type { ApiEvent } from './types';
import type { AppEvent } from '@/types';

export async function fetchMonthNotifications(year: number, month: number): Promise<AppEvent[]> {
  const res = await invokeFunction<{ data: ApiEvent[] }>(
    `notifications/month?year=${year}&month=${month}`
  );
  return mapAppEvents(res.data ?? []);
}

export async function createNotification(data: {
  title: string;
  notificationDate: string;
  endDate?: string | null;
  message?: string;
  eventTime?: string | null;
  childId?: string;
}): Promise<AppEvent> {
  const body: Record<string, unknown> = {
    title: data.title,
    notification_date: data.notificationDate,
    message: data.message ?? '',
    event_time: data.eventTime?.trim() ? data.eventTime.trim() : null,
    child_id: data.childId ?? null,
  };
  if (data.endDate !== undefined) {
    body.end_date = data.endDate?.trim() ? data.endDate.trim() : null;
  }
  const res = await invokeFunction<{ success: boolean; data: ApiEvent }>('notifications', {
    method: 'POST',
    body,
  });
  return mapAppEvents([res.data])[0];
}

export async function updateNotification(
  id: string,
  data: {
    title?: string;
    notificationDate?: string;
    endDate?: string | null;
    message?: string | null;
    eventTime?: string | null;
    childId?: string | null;
  }
): Promise<AppEvent> {
  const body: Record<string, unknown> = {};
  if (data.title !== undefined) body.title = data.title;
  if (data.notificationDate !== undefined) body.notification_date = data.notificationDate;
  if (data.endDate !== undefined) {
    body.end_date = data.endDate?.trim() ? data.endDate.trim() : null;
  }
  if (data.message !== undefined) body.message = data.message;
  if (data.eventTime !== undefined) {
    body.event_time = data.eventTime?.trim() ? data.eventTime.trim() : null;
  }
  if (data.childId !== undefined) body.child_id = data.childId;

  const res = await invokeFunction<{ success: boolean; data: ApiEvent }>(`notifications/${id}`, {
    method: 'PATCH',
    body,
  });
  return mapAppEvents([res.data])[0];
}

export async function deleteNotification(id: string): Promise<void> {
  await invokeFunction(`notifications/${id}`, { method: 'DELETE' });
}
