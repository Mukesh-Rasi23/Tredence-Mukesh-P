"use client"

import { useWorkflow } from "@/lib/workflow-context"
import { StartNodeForm } from "./forms/start-node-form"
import { TaskNodeForm } from "./forms/task-node-form"
import { ApprovalNodeForm } from "./forms/approval-node-form"
import { AutomatedNodeForm } from "./forms/automated-node-form"
import { EndNodeForm } from "./forms/end-node-form"
import { Card } from "@/components/ui/card"

export function NodeEditPanel() {
  const { workflow, selectedNodeId } = useWorkflow()

  if (!selectedNodeId) {
    return (
      <div className="p-6 h-full flex items-center justify-center">
        <Card className="p-4 border border-dashed border-border text-center">
          <p className="text-sm text-text-secondary">Select a node to edit</p>
        </Card>
      </div>
    )
  }

  const node = workflow.nodes.find((n) => n.id === selectedNodeId)
  if (!node) return null

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-lg font-semibold text-foreground">Node Editor</h2>

      {node.data.type === "start" && <StartNodeForm nodeId={node.id} data={node.data} />}
      {node.data.type === "task" && <TaskNodeForm nodeId={node.id} data={node.data} />}
      {node.data.type === "approval" && <ApprovalNodeForm nodeId={node.id} data={node.data} />}
      {node.data.type === "automated" && <AutomatedNodeForm nodeId={node.id} data={node.data} />}
      {node.data.type === "end" && <EndNodeForm nodeId={node.id} data={node.data} />}
    </div>
  )
}
