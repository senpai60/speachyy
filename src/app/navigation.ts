export type FeatureTab = 'week-practice' | 'articles' | 'settings'

export interface NavFeatureItem {
  id: FeatureTab
  label: string
  hint: string
}

export const FEATURE_NAV_ITEMS: NavFeatureItem[] = [
  {
    id: 'week-practice',
    label: 'Week Practice',
    hint: '15 sentences / week',
  },
  {
    id: 'articles',
    label: 'Articles',
    hint: 'Related & saved',
  },
  {
    id: 'settings',
    label: 'Settings',
    hint: 'Preferences & data',
  },
]
