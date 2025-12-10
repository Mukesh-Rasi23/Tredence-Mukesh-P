import type { AutomationAction, SimulationResult, Workflow, SimulationStep } from "./types"

// Mock automation actions
export const AUTOMATION_ACTIONS: AutomationAction[] = [
  {
    id: "send_email",
    label: "Send Email",
    params: ["to", "subject", "template"],
  },
  {
    id: "generate_doc",
    label: "Generate Document",
    params: ["template", "recipient", "format"],
  },
  {
    id: "create_user",
    label: "Create User Account",
    params: ["email", "department", "role"],
  },
  {
    id: "schedule_meeting",
    label: "Schedule Meeting",
    params: ["attendees", "date", "duration"],
  },
  {
    id: "sync_system",
    label: "Sync to External System",
    params: ["system", "data_mapping"],
  },
]

export async function getAutomationActions(): Promise<AutomationAction[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(AUTOMATION_ACTIONS), 300)
  })
}

export async function simulateWorkflow(workflow: Workflow): Promise<SimulationResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const errors: string[] = []
      const steps: SimulationStep[] = []

      // Validate workflow structure
      if (workflow.nodes.length === 0) {
        errors.push("Workflow has no nodes")
        resolve({ success: false, steps: [], errors })
        return
      }

      const startNodes = workflow.nodes.filter((n) => n.data.type === "start")
      const endNodes = workflow.nodes.filter((n) => n.data.type === "end")

      if (startNodes.length === 0) {
        errors.push("Workflow must have a Start node")
      }
      if (endNodes.length === 0) {
        errors.push("Workflow must have an End node")
      }

      // Check for cycles (simple DFS)
      const hasIncomingEdges = new Set(workflow.edges.map((e) => e.target))
      const startNodeIds = workflow.nodes
        .filter((n) => n.data.type === "start" && !hasIncomingEdges.has(n.id))
        .map((n) => n.id)

      if (startNodeIds.length === 0 && workflow.edges.length > 0) {
        errors.push("No valid workflow entry point (Start node must have no incoming edges)")
      }

      // Simulate execution path
      if (errors.length === 0) {
        const nodeMap = new Map(workflow.nodes.map((n) => [n.id, n]))
        let currentNodeId = startNodeIds[0]
        const visited = new Set<string>()
        const maxSteps = 50 // Prevent infinite loops

        for (let i = 0; i < maxSteps && currentNodeId; i++) {
          if (visited.has(currentNodeId)) {
            errors.push("Cycle detected in workflow")
            break
          }

          visited.add(currentNodeId)
          const node = nodeMap.get(currentNodeId)

          if (!node) break

          steps.push({
            nodeId: currentNodeId,
            nodeLabel: node.data.label,
            status: "completed",
            message: `Executed: ${node.data.label} (${node.data.type})`,
            timestamp: new Date(Date.now() + i * 1000).toISOString(),
          })

          // Find next node
          const nextEdge = workflow.edges.find((e) => e.source === currentNodeId)
          currentNodeId = nextEdge?.target || ""
        }
      }

      resolve({
        success: errors.length === 0,
        steps,
        errors,
      })
    }, 500)
  })
}
