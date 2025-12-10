"use client"

import { useState } from "react"
import { useWorkflow } from "@/lib/workflow-context"
import type { EndNodeData } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"

interface EndNodeFormProps {
  nodeId: string
  data: EndNodeData
}

export function EndNodeForm({ nodeId, data }: EndNodeFormProps) {
  const { updateNodeData } = useWorkflow()
  const [label, setLabel] = useState(data.label)
  const [endMessage, setEndMessage] = useState(data.endMessage)
  const [includeSummary, setIncludeSummary] = useState(data.includeSummary)

  const handleSave = () => {
    updateNodeData(nodeId, {
      ...data,
      label,
      endMessage,
      includeSummary,
    })
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 border border-border">
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">End Title</Label>
            <Input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g., Workflow Complete"
              className="mt-1 bg-input border-border text-foreground"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">End Message</Label>
            <Textarea
              value={endMessage}
              onChange={(e) => setEndMessage(e.target.value)}
              placeholder="Message to display when workflow completes"
              className="mt-1 bg-input border-border text-foreground min-h-20 resize-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              checked={includeSummary}
              onCheckedChange={(checked) => setIncludeSummary(checked === true)}
              className="border-border"
            />
            <Label className="text-sm font-medium cursor-pointer">Include workflow summary</Label>
          </div>

          <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent-dark text-foreground">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  )
}
