import { createFileRoute } from '@tanstack/react-router'
import { PortfolioApp } from '@/components/PortfolioApp'

export const Route = createFileRoute('/')({
  component: PortfolioApp,
})
