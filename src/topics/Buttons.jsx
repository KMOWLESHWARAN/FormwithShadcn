import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from "lucide-react"

function Buttons() {
  return (
    <div className="flex gap-4 p-10">

        <Button size="lg" className="bg-red-600">Default</Button>
        <Button variant="secondary" size="default">Secondary</Button>
        <Button variant="outline" size="lg"> Outline</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link" disabled>Link</Button>
        <Button className="py-3">
          <Plus className="mr-2 h-4 w-4" />
          Add Items
        </Button>

        <Button onClick={() => alert("Button Clicked!")}>
          Click
        </Button>

        <Button className="bg-purple-600 hover:bg-purple-700">
          Custom Button
        </Button>

    </div>
  )
}

export default Buttons