export interface WorldCity {
  id: string;
  name: string;
  country: string;
  timezone: string;
  offsetLabel: string;
  abbreviation: string;
  sunset?: string;
  sunrise?: string;
}

export type NavigationItem = 'Clock' | 'Timer' | 'Alarms' | 'Settings';
