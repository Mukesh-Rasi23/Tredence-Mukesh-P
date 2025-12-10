"use client"

import { useState, useEffect } from "react"
import { useWorkflow } from "@/lib/workflow-context"
import type { AutomatedStepNodeData, AutomationAction } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getAutomationActions } from "@/lib/api-mock"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface AutomatedNodeFormProps {
  nodeId: string
  data: AutomatedStepNodeData
}

export function AutomatedNodeForm({ nodeId, data }: AutomatedNodeFormProps) {
  const { updateNodeData } = useWorkflow()
  const [label, setLabel] = useState(data.label)
  const [actionId, setActionId] = useState(data.actionId)
  const [actionParams, setActionParams] = useState(data.actionParams)
  const [actions, setActions] = useState<AutomationAction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAutomationActions()
      .then(setActions)
      .finally(() => setLoading(false))
  }, [])

  const currentAction = actions.find((a) => a.id === actionId)

  const handleSave = () => {
    updateNodeData(nodeId, {
      ...data,
      label,
      actionId,
      actionParams,
    })
  }

  const updateParam = (param: string, value: string) => {
    setActionParams({
      ...actionParams,
      [param]: value,
    })
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 border border-border">
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Title</Label>
            <Input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Automated step title"
              className="mt-1 bg-input border-border text-foreground"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">Action Type</Label>
            <Select value={actionId} onValueChange={setActionId}>
              <SelectTrigger className="mt-1 bg-input border-border text-foreground">
                <SelectValue placeholder={loading ? "Loading..." : "Select action"} />
              </SelectTrigger>
              <SelectContent>
                {actions.map((action) => (
                  <SelectItem key={action.id} value={action.id}>
                    {action.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {currentAction && (
            <div className="border-t border-border pt-4">
              <Label className="text-sm font-medium block mb-3">Action Parameters</Label>
              <div className="space-y-3">
                {currentAction.params.map((param) => (
                  <div key={param}>
                    <Label className="text-xs text-text-secondary">{param}</Label>
                    <Input
                      value={actionParams[param] || ""}
                      onChange={(e) => updateParam(param, e.target.value)}
                      placeholder={`Enter ${param}`}
                      className="mt-1 h-8 bg-input border-border text-foreground text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent-dark text-foreground">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  )
}
