export type NodeType = "start" | "task" | "approval" | "automated" | "end"

export interface KeyValuePair {
  key: string
  value: string
}

export interface AutomationAction {
  id: string
  label: string
  params: string[]
}

export interface BaseNodeData {
  label: string
}

export interface StartNodeData extends BaseNodeData {
  type: "start"
  metadata: KeyValuePair[]
}

export interface TaskNodeData extends BaseNodeData {
  type: "task"
  description: string
  assignee: string
  dueDate: string
  customFields: KeyValuePair[]
}

export interface ApprovalNodeData extends BaseNodeData {
  type: "approval"
  approverRole: string
  autoApproveThreshold: number
}

export interface AutomatedStepNodeData extends BaseNodeData {
  type: "automated"
  actionId: string
  actionParams: Record<string, string>
}

export interface EndNodeData extends BaseNodeData {
  type: "end"
  endMessage: string
  includeSummary: boolean
}

export type NodeData = StartNodeData | TaskNodeData | ApprovalNodeData | AutomatedStepNodeData | EndNodeData

export interface WorkflowEdge {
  id: string
  source: string
  target: string
}

export interface Workflow {
  nodes: Array<{ id: string; data: NodeData; position: { x: number; y: number } }>
  edges: WorkflowEdge[]
}

export interface SimulationStep {
  nodeId: string
  nodeLabel: string
  status: "pending" | "completed" | "failed"
  message: string
  timestamp: string
}

export interface SimulationResult {
  success: boolean
  steps: SimulationStep[]
  errors: string[]
}
