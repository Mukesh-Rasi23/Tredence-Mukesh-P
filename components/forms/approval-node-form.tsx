"use client"

import { useState } from "react"
import { useWorkflow } from "@/lib/workflow-context"
import type { ApprovalNodeData } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ApprovalNodeFormProps {
  nodeId: string
  data: ApprovalNodeData
}

const APPROVER_ROLES = ["Manager", "HRBP", "Director", "CEO", "Finance"]

export function ApprovalNodeForm({ nodeId, data }: ApprovalNodeFormProps) {
  const { updateNodeData } = useWorkflow()
  const [label, setLabel] = useState(data.label)
  const [approverRole, setApproverRole] = useState(data.approverRole)
  const [threshold, setThreshold] = useState(String(data.autoApproveThreshold))

  const handleSave = () => {
    updateNodeData(nodeId, {
      ...data,
      label,
      approverRole,
      autoApproveThreshold: Number.parseInt(threshold) || 0,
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
              placeholder="Approval step title"
              className="mt-1 bg-input border-border text-foreground"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">Approver Role</Label>
            <Select value={approverRole} onValueChange={setApproverRole}>
              <SelectTrigger className="mt-1 bg-input border-border text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {APPROVER_ROLES.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium">Auto-Approve Threshold</Label>
            <Input
              type="number"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              placeholder="0"
              className="mt-1 bg-input border-border text-foreground"
            />
            <p className="text-xs text-text-secondary mt-1">Automatically approve if amount is below this value</p>
          </div>

          <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent-dark text-foreground">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  )
}
