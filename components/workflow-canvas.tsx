"use client"

import type React from "react"

import { useRef, useState } from "react"
import { useWorkflow } from "@/lib/workflow-context"
import type { NodeType, NodeData } from "@/lib/types"
import { WorkflowNode } from "./workflow-node"
import { X } from "lucide-react"

export function WorkflowCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const { workflow, addNode, setSelectedNodeId, removeNode, addEdge, removeEdge } = useWorkflow()
  const [connectionMode, setConnectionMode] = useState<{
    sourceId: string
    sourcePos: { x: number; y: number }
  } | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const nodeType = e.dataTransfer.getData("nodeType") as NodeType
    if (!nodeType || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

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

    addNode(`node-${Date.now()}`, defaults[nodeType], { x, y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && connectionMode) {
      setConnectionMode(null)
    }
  }

  return (
    <div
      ref={canvasRef}
      className="relative flex-1 bg-gradient-to-br from-card to-background overflow-auto"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onMouseMove={handleMouseMove}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, #30363d 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Edges */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {workflow.edges.map((edge) => {
          const source = workflow.nodes.find((n) => n.id === edge.source)
          const target = workflow.nodes.find((n) => n.id === edge.target)

          if (!source || !target) return null

          const x1 = source.position.x + 120
          const y1 = source.position.y + 50
          const x2 = target.position.x + 120
          const y2 = target.position.y

          return (
            <g key={edge.id}>
              <path
                d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + 50} ${x2} ${y2}`}
                stroke="#58a6ff"
                strokeWidth="2"
                fill="none"
              />
              <button
                onClick={() => removeEdge(edge.id)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 opacity-0 hover:opacity-100"
                style={{
                  left: `${(x1 + x2) / 2}px`,
                  top: `${(y1 + y2) / 2 + 25}px`,
                  pointerEvents: "auto",
                }}
              >
                <X className="w-4 h-4 text-accent-red bg-card rounded-full" />
              </button>
            </g>
          )
        })}

        {connectionMode && (
          <path
            d={`M ${connectionMode.sourcePos.x + 120} ${connectionMode.sourcePos.y + 50} Q ${(connectionMode.sourcePos.x + 120 + mousePos.x) / 2} ${(connectionMode.sourcePos.y + 50 + mousePos.y) / 2 + 50} ${mousePos.x} ${mousePos.y}`}
            stroke="#58a6ff"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            opacity="0.6"
          />
        )}
      </svg>

      {/* Nodes */}
      <div className="relative">
        {workflow.nodes.map((node) => (
          <WorkflowNode
            key={node.id}
            id={node.id}
            data={node.data}
            position={node.position}
            onSelect={() => setSelectedNodeId(node.id)}
            onDelete={() => removeNode(node.id)}
            onConnectStart={() => {
              setConnectionMode({
                sourceId: node.id,
                sourcePos: node.position,
              })
            }}
            onConnectEnd={() => {
              setConnectionMode(null)
            }}
            onConnectTarget={() => {
              if (connectionMode && connectionMode.sourceId !== node.id) {
                addEdge(connectionMode.sourceId, node.id)
                setConnectionMode(null)
              }
            }}
            isConnecting={connectionMode?.sourceId === node.id}
            canBeTarget={connectionMode !== null && connectionMode.sourceId !== node.id}
          />
        ))}
      </div>

      {/* Empty state */}
      {workflow.nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-text-secondary text-lg">Drag nodes from the sidebar to start</p>
            <p className="text-text-tertiary text-sm mt-2">Build your workflow by connecting nodes</p>
          </div>
        </div>
      )}

      {/* Connection mode help text */}
      {connectionMode && (
        <div className="absolute bottom-4 left-4 bg-card border border-border rounded px-3 py-2 text-xs text-text-secondary">
          Click on a node to connect, or press ESC to cancel
        </div>
      )}
    </div>
  )
}
