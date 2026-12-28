/**
 * Official CHIELSAM STUDIOS Communications Data
 * -----------------------------------------------------------------------------
 * Add verified announcements, updates, and events here as they are published.
 * Leave arrays empty (`[]`) when there are no active notices to display;
 * the website will automatically render the official studio empty states.
 */

export type AnnouncementCategory =
  | 'Official Game Release'
  | 'Game Update'
  | 'Studio Announcement'
  | 'Company Development'
  | 'Gaming News'
  | 'Special Announcement';

export interface AnnouncementItem {
  id: string;
  date: string;
  category: AnnouncementCategory;
  title: string;
  summary: string;
  body: string[];
  actionLabel?: string;
  actionUrl?: string;
}

export type UpdateCategory =
  | 'Studio Update'
  | 'Game Update'
  | 'Patch Notes'
  | 'Platform Notice'
  | 'Policy Update';

export interface UpdateItem {
  id: string;
  date: string;
  category: UpdateCategory;
  title: string;
  summary: string;
  details: string[];
}

export type EventCategory =
  | 'Showcase'
  | 'Community Event'
  | 'Launch Event'
  | 'Livestream'
  | 'Special Occasion';

export interface EventItem {
  id: string;
  date: string;
  timeOrWindow: string;
  locationOrFormat: string;
  category: EventCategory;
  title: string;
  summary: string;
  registrationUrl?: string;
}

/**
 * ANNOUNCEMENTS
 * Currently empty. To publish an announcement, add an object matching `AnnouncementItem`:
 * {
 *   id: 'unique-id',
 *   date: 'YYYY-MM-DD',
 *   category: 'Studio Announcement',
 *   title: 'Headline here',
 *   summary: 'Brief summary shown in lists.',
 *   body: ['Paragraph 1...', 'Paragraph 2...'],
 * }
 */
export const ANNOUNCEMENTS: AnnouncementItem[] = [];

export const ANNOUNCEMENT_CATEGORIES: readonly ('All' | AnnouncementCategory)[] = [
  'All',
  'Official Game Release',
  'Game Update',
  'Studio Announcement',
  'Company Development',
  'Gaming News',
  'Special Announcement',
];

/**
 * UPDATES
 * Currently empty. Add verified `UpdateItem` objects here when ready.
 */
export const UPDATES: UpdateItem[] = [];

export const UPDATE_CATEGORIES: readonly ('All' | UpdateCategory)[] = [
  'All',
  'Studio Update',
  'Game Update',
  'Patch Notes',
  'Platform Notice',
  'Policy Update',
];

/**
 * EVENTS
 * Currently empty. Add verified `EventItem` objects here when scheduled.
 */
export const EVENTS: EventItem[] = [];

export const EVENT_CATEGORIES: readonly ('All' | EventCategory)[] = [
  'All',
  'Showcase',
  'Community Event',
  'Launch Event',
  'Livestream',
  'Special Occasion',
];
