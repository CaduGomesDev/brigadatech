import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { PageBreadcrumbBar } from './PageBreadcrumbBar'

interface LayoutProps {
  children: React.ReactNode
  title?: string
  headerGreeting?: React.ReactNode
  headerSummary?: React.ReactNode
}

export function Layout({ children, title, headerGreeting, headerSummary }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-[#1C1C1C] overflow-hidden">
      <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 overflow-hidden min-w-0 max-w-full">
        <Header
          title={title}
          greeting={headerGreeting}
          summary={headerSummary}
          onMenuToggle={() => setSidebarOpen(o => !o)}
        />
        <PageBreadcrumbBar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="p-4 md:p-6 max-w-screen-2xl mx-auto w-full min-w-0">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
