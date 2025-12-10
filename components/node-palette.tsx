"use client"

import type React from "react"
import { useWorkflow } from "@/lib/workflow-context"
import type { NodeType, NodeData } from "@/lib/types"
import { Card } from "@/components/ui/card"

const NODE_TYPES: Array<{ type: NodeType; label: string; description: string; color: string }> = [
  {
    type: "start",
    label: "Start",
    description: "Workflow entry point",
    color: "bg-accent-green",
  },
  {
    type: "task",
    label: "Task",
    description: "Human task assignment",
    color: "bg-accent",
  },
  {
    type: "approval",
    label: "Approval",
    description: "Manager approval step",
    color: "bg-accent-yellow",
  },
  {
    type: "automated",
    label: "Automated",
    description: "System action",
    color: "bg-primary",
  },
  {
    type: "end",
    label: "End",
    description: "Workflow completion",
    color: "bg-accent-red",
  },
]

export function NodePalette() {
  const { addNode } = useWorkflow()

  const handleDragStart = (e: React.DragEvent, nodeType: NodeType) => {
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("nodeType", nodeType)
  }

  const getDefaultData = (type: NodeType): NodeData => {
    const defaults: Record<NodeType, NodeData> = {
      start: {
        type: "start",
        label: "Start Workflow",
        metadata: [],
      },
      task: {
        type: "task",
        label: "New Task",
        description: "",
        assignee: "",
        dueDate: "",
        customFields: [],
      },
      approval: {
        type: "approval",
        label: "Approval",
        approverRole: "Manager",
        autoApproveThreshold: 0,
      },
      automated: {
        type: "automated",
        label: "Automated Step",
        actionId: "",
        actionParams: {},
      },
      end: {
        type: "end",
        label: "End Workflow",
        endMessage: "",
        includeSummary: false,
      },
    }
    return defaults[type]
  }

  return (
    <div className="p-4">
      <h2 className="text-sm font-semibold text-foreground mb-4">Node Types</h2>
      <div className="space-y-2">
        {NODE_TYPES.map(({ type, label, description, color }) => (
          <Card
            key={type}
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            className="p-3 cursor-move hover:bg-border transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className={`${color} w-3 h-3 rounded-full mt-1 flex-shrink-0`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-xs text-text-secondary mt-0.5">{description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
