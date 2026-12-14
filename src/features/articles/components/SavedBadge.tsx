import { BookmarkIcon } from '../../../shared/components/Icons'

interface SavedBadgeProps {
  saved: boolean
}

export function SavedBadge({ saved }: SavedBadgeProps) {
  return (
    <button
      type="button"
      className={`save-permanent-btn ${saved ? 'save-permanent-btn--saved' : ''}`}
    >
      <BookmarkIcon size={14} filled={saved} />
      {saved ? 'Saved Permanently' : 'Save Permanently'}
    </button>
  )
}
