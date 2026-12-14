import type { ReactNode } from 'react'
import './shared.css'

interface SurfaceCardProps {
  children: ReactNode
  elevated?: boolean
  className?: string
}

export function SurfaceCard({ children, elevated = false, className = '' }: SurfaceCardProps) {
  return (
    <div
      className={`surface-card ${elevated ? 'surface-card--elevated' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}
