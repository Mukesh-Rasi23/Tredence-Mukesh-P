"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import type { Workflow, NodeData } from "./types"

interface WorkflowContextType {
  workflow: Workflow
  selectedNodeId: string | null
  setSelectedNodeId: (id: string | null) => void
  updateNodeData: (nodeId: string, data: NodeData) => void
  addNode: (id: string, data: NodeData, position: { x: number; y: number }) => void
  removeNode: (nodeId: string) => void
  addEdge: (sourceId: string, targetId: string) => void
  removeEdge: (edgeId: string) => void
  setWorkflow: (workflow: Workflow) => void
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined)

export function WorkflowProvider({ children }: { children: React.ReactNode }) {
  const [workflow, setWorkflow] = useState<Workflow>({
    nodes: [],
    edges: [],
  })
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)

  const updateNodeData = useCallback((nodeId: string, data: NodeData) => {
    setWorkflow((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === nodeId ? { ...n, data } : n)),
    }))
  }, [])

  const addNode = useCallback((id: string, data: NodeData, position: { x: number; y: number }) => {
    setWorkflow((prev) => ({
      ...prev,
      nodes: [...prev.nodes, { id, data, position }],
    }))
  }, [])

  const removeNode = useCallback((nodeId: string) => {
    setWorkflow((prev) => ({
      ...prev,
      nodes: prev.nodes.filter((n) => n.id !== nodeId),
      edges: prev.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
    }))
    setSelectedNodeId(null)
  }, [])

  const addEdge = useCallback((sourceId: string, targetId: string) => {
    setWorkflow((prev) => {
      const edgeId = `${sourceId}-${targetId}-${Date.now()}`
      return {
        ...prev,
        edges: [...prev.edges, { id: edgeId, source: sourceId, target: targetId }],
      }
    })
  }, [])

  const removeEdge = useCallback((edgeId: string) => {
    setWorkflow((prev) => ({
      ...prev,
      edges: prev.edges.filter((e) => e.id !== edgeId),
    }))
  }, [])

  return (
    <WorkflowContext.Provider
      value={{
        workflow,
        selectedNodeId,
        setSelectedNodeId,
        updateNodeData,
        addNode,
        removeNode,
        addEdge,
        removeEdge,
        setWorkflow,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  )
}

export function useWorkflow() {
  const context = useContext(WorkflowContext)
  if (!context) {
    throw new Error("useWorkflow must be used within WorkflowProvider")
  }
  return context
}
