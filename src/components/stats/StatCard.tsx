import type { ReactNode } from 'react'

interface Props {
  label: string
  className?: string
  children: ReactNode
}

export function StatCard({ label, className = '', children }: Props) {
  return (
    <div className={`stat ${className}`}>
      <div className="stat-label">{label}</div>
      {children}
    </div>
  )
}
