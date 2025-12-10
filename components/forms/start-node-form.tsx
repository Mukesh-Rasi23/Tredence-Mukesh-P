"use client"

import { useState } from "react"
import { useWorkflow } from "@/lib/workflow-context"
import type { StartNodeData } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X, Plus } from "lucide-react"

interface StartNodeFormProps {
  nodeId: string
  data: StartNodeData
}

export function StartNodeForm({ nodeId, data }: StartNodeFormProps) {
  const { updateNodeData } = useWorkflow()
  const [label, setLabel] = useState(data.label)
  const [metadata, setMetadata] = useState(data.metadata)

  const handleSave = () => {
    updateNodeData(nodeId, {
      ...data,
      label,
      metadata,
    })
  }

  const addMetadata = () => {
    const newMetadata = [...metadata, { key: "", value: "" }]
    setMetadata(newMetadata)
  }

  const updateMetadata = (index: number, field: "key" | "value", val: string) => {
    const updated = [...metadata]
    updated[index] = { ...updated[index], [field]: val }
    setMetadata(updated)
  }

  const removeMetadata = (index: number) => {
    setMetadata(metadata.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 border border-border">
        <div className="space-y-4">
          {/* Title */}
          <div>
            <Label className="text-sm font-medium">Start Title</Label>
            <Input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g., Onboarding Start"
              className="mt-1 bg-input border-border text-foreground"
            />
          </div>

          {/* Metadata */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Metadata (Optional)</Label>
              <Button size="sm" variant="ghost" onClick={addMetadata} className="h-6 gap-1 text-xs">
                <Plus className="w-3 h-3" />
                Add
              </Button>
            </div>

            <div className="space-y-2">
              {metadata.map((item, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    placeholder="Key"
                    value={item.key}
                    onChange={(e) => updateMetadata(idx, "key", e.target.value)}
                    className="h-8 bg-input border-border text-foreground text-sm flex-1"
                  />
                  <Input
                    placeholder="Value"
                    value={item.value}
                    onChange={(e) => updateMetadata(idx, "value", e.target.value)}
                    className="h-8 bg-input border-border text-foreground text-sm flex-1"
                  />
                  <Button size="sm" variant="ghost" onClick={() => removeMetadata(idx)} className="h-8 w-8">
                    <X className="w-4 h-4 text-accent-red" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Save button */}
          <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent-dark text-foreground">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  )
}
