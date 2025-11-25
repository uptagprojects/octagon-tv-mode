export interface Activity {
  id: string;
  type: 'announcement' | 'guide' | 'event' | 'course';
  title: string;
  context: string;
  publishedDate: string;
}
