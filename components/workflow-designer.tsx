"use client"

import { useState } from "react"
import { WorkflowProvider } from "@/lib/workflow-context"
import { CanvasHeader } from "./canvas-header"
import { NodePalette } from "./node-palette"
import { WorkflowCanvas } from "./workflow-canvas"
import { NodeEditPanel } from "./node-edit-panel"
import { TestSandbox } from "./test-sandbox"

export function WorkflowDesigner() {
  const [showSandbox, setShowSandbox] = useState(false)

  return (
    <WorkflowProvider>
      <div className="flex flex-col h-screen bg-background">
        {/* Header */}
        <CanvasHeader onTestClick={() => setShowSandbox(!showSandbox)} />

        {/* Main content */}
        <div className="flex flex-1 overflow-hidden gap-px bg-border">
          {/* Left sidebar - Node palette */}
          <div className="w-56 bg-card border-r border-border overflow-y-auto">
            <NodePalette />
          </div>

          {/* Center - Canvas */}
          <div className="flex-1 flex flex-col overflow-hidden bg-background">
            <WorkflowCanvas />
          </div>

          {/* Right sidebar - Node editor or Test sandbox */}
          <div className="w-80 bg-card border-l border-border overflow-y-auto">
            {showSandbox ? <TestSandbox /> : <NodeEditPanel />}
          </div>
        </div>
      </div>
    </WorkflowProvider>
  )
}
