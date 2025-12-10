"use client"

import { useState } from "react"
import { useWorkflow } from "@/lib/workflow-context"
import type { TaskNodeData } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { X, Plus } from "lucide-react"

interface TaskNodeFormProps {
  nodeId: string
  data: TaskNodeData
}

export function TaskNodeForm({ nodeId, data }: TaskNodeFormProps) {
  const { updateNodeData } = useWorkflow()
  const [label, setLabel] = useState(data.label)
  const [description, setDescription] = useState(data.description)
  const [assignee, setAssignee] = useState(data.assignee)
  const [dueDate, setDueDate] = useState(data.dueDate)
  const [customFields, setCustomFields] = useState(data.customFields)

  const handleSave = () => {
    updateNodeData(nodeId, {
      ...data,
      label,
      description,
      assignee,
      dueDate,
      customFields,
    })
  }

  const addField = () => {
    setCustomFields([...customFields, { key: "", value: "" }])
  }

  const updateField = (index: number, field: "key" | "value", val: string) => {
    const updated = [...customFields]
    updated[index] = { ...updated[index], [field]: val }
    setCustomFields(updated)
  }

  const removeField = (index: number) => {
    setCustomFields(customFields.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 border border-border">
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Title *</Label>
            <Input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Task title"
              className="mt-1 bg-input border-border text-foreground"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Task description"
              className="mt-1 bg-input border-border text-foreground min-h-20 resize-none"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">Assignee</Label>
            <Input
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              placeholder="e.g., john@example.com"
              className="mt-1 bg-input border-border text-foreground"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">Due Date</Label>
            <Input
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              placeholder="YYYY-MM-DD"
              className="mt-1 bg-input border-border text-foreground"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Custom Fields</Label>
              <Button size="sm" variant="ghost" onClick={addField} className="h-6 gap-1 text-xs">
                <Plus className="w-3 h-3" />
                Add
              </Button>
            </div>

            <div className="space-y-2">
              {customFields.map((field, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    placeholder="Key"
                    value={field.key}
                    onChange={(e) => updateField(idx, "key", e.target.value)}
                    className="h-8 bg-input border-border text-foreground text-sm flex-1"
                  />
                  <Input
                    placeholder="Value"
                    value={field.value}
                    onChange={(e) => updateField(idx, "value", e.target.value)}
                    className="h-8 bg-input border-border text-foreground text-sm flex-1"
                  />
                  <Button size="sm" variant="ghost" onClick={() => removeField(idx)} className="h-8 w-8">
                    <X className="w-4 h-4 text-accent-red" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent-dark text-foreground">
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  )
}
