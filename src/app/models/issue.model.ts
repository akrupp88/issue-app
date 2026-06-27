export interface Issue {
  id: string;
  userId: string;
  type: string;
  eventDate: string;
  description: string;
  status: 'offen' | 'wird bearbeitet' | 'abgeschlossen' | 'abgelehnt';
  createdDate: string;
  modifiedDate?: string;
  completedDate?: string;
  historyEntries: HistoryEntry[];
}

export interface HistoryEntry {
  date: string;
  status: string;
  comment?: string;
}
