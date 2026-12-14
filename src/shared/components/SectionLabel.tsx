import type { ReactNode } from 'react'
import './shared.css'

interface SectionLabelProps {
  children: ReactNode
  className?: string
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return <span className={`section-label ${className}`.trim()}>{children}</span>
}
