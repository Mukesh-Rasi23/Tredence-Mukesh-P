"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { NodeData } from "@/lib/types"
import { X, Plus } from "lucide-react"

interface WorkflowNodeProps {
  id: string
  data: NodeData
  position: { x: number; y: number }
  onSelect: () => void
  onDelete: () => void
  onConnectStart: () => void
  onConnectEnd: () => void
  onConnectTarget: () => void
  isConnecting: boolean
  canBeTarget: boolean
}

const NODE_COLORS: Record<string, { bg: string; border: string; dot: string }> = {
  start: { bg: "bg-green-500/10", border: "border-green-500/30", dot: "bg-accent-green" },
  task: { bg: "bg-blue-500/10", border: "border-blue-500/30", dot: "bg-accent" },
  approval: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", dot: "bg-accent-yellow" },
  automated: { bg: "bg-purple-500/10", border: "border-purple-500/30", dot: "bg-primary" },
  end: { bg: "bg-red-500/10", border: "border-red-500/30", dot: "bg-accent-red" },
}

export function WorkflowNode({
  id,
  data,
  position,
  onSelect,
  onDelete,
  onConnectStart,
  onConnectEnd,
  onConnectTarget,
  isConnecting,
  canBeTarget,
}: WorkflowNodeProps) {
  const colors = NODE_COLORS[data.type]

  return (
    <div
      style={{
        position: "absolute",
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: "240px",
      }}
      className="select-none"
    >
      <Card
        onClick={onSelect}
        className={`p-4 cursor-pointer transition-all hover:shadow-lg ${colors.bg} border-2 ${colors.border} ${
          canBeTarget ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""
        }`}
      >
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className={`${colors.dot} w-2 h-2 rounded-full flex-shrink-0`} />
              <h3 className="font-semibold text-sm text-foreground truncate">{data.label}</h3>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
              className="flex-shrink-0 text-text-secondary hover:text-accent-red transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Type badge */}
          <div className="text-xs text-text-secondary bg-card rounded px-2 py-1 w-fit">{data.type}</div>

          {/* Node-specific info */}
          {data.type === "task" && (
            <div className="text-xs text-text-secondary">
              {data.assignee && <p>👤 {data.assignee}</p>}
              {data.dueDate && <p>📅 {data.dueDate}</p>}
            </div>
          )}

          {data.type === "approval" && (
            <div className="text-xs text-text-secondary">
              <p>Role: {data.approverRole}</p>
              <p>Threshold: {data.autoApproveThreshold}</p>
            </div>
          )}

          {data.type === "automated" && data.actionId && (
            <div className="text-xs text-text-secondary">
              <p>Action: {data.actionId}</p>
            </div>
          )}

          <div className="flex gap-2 pt-2 border-t border-border">
            <Button
              size="sm"
              variant={isConnecting ? "destructive" : "ghost"}
              className="flex-1 h-7 text-xs"
              onClick={(e) => {
                e.stopPropagation()
                if (isConnecting) {
                  onConnectEnd()
                } else {
                  onConnectStart()
                }
              }}
            >
              <Plus className="w-3 h-3 mr-1" />
              {isConnecting ? "Cancel" : "Connect"}
            </Button>
            {canBeTarget && (
              <Button
                size="sm"
                variant="default"
                className="flex-1 h-7 text-xs bg-accent hover:bg-accent/90"
                onClick={(e) => {
                  e.stopPropagation()
                  onConnectTarget()
                }}
              >
                Connect to
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
