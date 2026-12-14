import type { ReactNode } from 'react'
import './shared.css'

interface PillProps {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'saved'
  className?: string
}

export function Pill({ children, tone = 'neutral', className = '' }: PillProps) {
  const toneClass = tone === 'neutral' ? '' : `ui-pill--${tone}`
  return <span className={`ui-pill ${toneClass} ${className}`.trim()}>{children}</span>
}
