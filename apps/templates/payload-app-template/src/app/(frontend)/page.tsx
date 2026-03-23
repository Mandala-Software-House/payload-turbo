import { Button } from '@repo/ui/components/button'
import React from 'react'
import '@repo/ui/globals.css'

export default async function HomePage() {
  return (
    <div className="flex p-8 items-center flex-col gap-8">
      <h1>Welcome to your new project.</h1>
      <Button>Hey this is button from component library</Button>
    </div>
  )
}
