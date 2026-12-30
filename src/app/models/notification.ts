export interface Notification {
  id: string;
  title: string;
  message: string;
  category: string;
  recipientId: string | null;
  createdAt: string;
  isRead: boolean;
}
