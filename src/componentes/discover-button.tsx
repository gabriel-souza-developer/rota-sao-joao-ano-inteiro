// Adaptado do Discover Button da ObsidianUI (MIT).
import type { ReactNode } from 'react'
import './discover-button.css'

type DiscoverButtonProps = {
  href: string
  label: string
  icon: ReactNode
  className?: string
}

export function DiscoverButton({ href, label, icon, className }: DiscoverButtonProps) {
  const classes = className
    ? `obsidian-discover-button ${className}`
    : 'obsidian-discover-button'

  return (
    <a className={classes} href={href}>
      <span className="obsidian-discover-button__fill" aria-hidden="true" />
      <span className="obsidian-discover-button__icon" aria-hidden="true">{icon}</span>
      <span className="obsidian-discover-button__text">{label}</span>
    </a>
  )
}
