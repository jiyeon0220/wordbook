import * as React from 'react'
import { Outlet, Link, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <React.Fragment>
      <header className="app-header">
        <Link to="/" className="logo">📖 단어장</Link>
      </header>
      <Outlet />
    </React.Fragment>
  )
}
