"use client"

import { Button } from "@/components/ui/button"
import { Play, Download, Upload } from "lucide-react"

interface CanvasHeaderProps {
  onTestClick: () => void
}

export function CanvasHeader({ onTestClick }: CanvasHeaderProps) {
  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Workflow Designer</h1>
        <p className="text-sm text-text-secondary mt-1">Create and manage HR workflows</p>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Upload className="w-4 h-4" />
          Import
        </Button>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export
        </Button>
        <Button size="sm" className="gap-2 bg-accent hover:bg-accent-dark" onClick={onTestClick}>
          <Play className="w-4 h-4" />
          Test Workflow
        </Button>
      </div>
    </header>
  )
}
