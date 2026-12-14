import * as React from 'react'
import { Outlet, Link, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <React.Fragment>
      <header>
        <Link to="/">단어장</Link>
        <hr />
      </header>
      <Outlet />
    </React.Fragment>
  )
}
