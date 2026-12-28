/** Runtime product trim switches. Disabled features remain in the codebase for later re-enabling. */
export const FEATURES = {
  garage: false,
  trips: false,
  dining: false,
  gym: false,
  spotify: false,
  media: false,
  omdb: false,
  nfcContactlessExchange: false,
  monthlyWrapped: false,
  devTools: false,
  complexCharts: {
    categoryMonthMatrix: false,
    monthlyBarChart: false,
    weeklyHeatmap: false,
    monthlyCalendarHeatmap: false,
  },
} as const;

export type FeatureKey = keyof Omit<typeof FEATURES, 'complexCharts'>;

export function isFabActionEnabled(id: string): boolean {
  switch (id) {
    case 'expense':
    case 'snap':
      return true;
    case 'fuel':
      return FEATURES.garage;
    case 'dining':
      return FEATURES.dining;
    case 'watchlist':
      return FEATURES.media;
    case 'gym':
      return FEATURES.gym;
    default:
      return false;
  }
}
