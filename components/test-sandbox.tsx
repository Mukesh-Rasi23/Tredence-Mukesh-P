"use client"

import { useState } from "react"
import { useWorkflow } from "@/lib/workflow-context"
import { simulateWorkflow } from "@/lib/api-mock"
import type { SimulationResult } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Play, AlertCircle, CheckCircle, Loader } from "lucide-react"

export function TestSandbox() {
  const { workflow } = useWorkflow()
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [loading, setLoading] = useState(false)

  const handleTest = async () => {
    setLoading(true)
    try {
      const simResult = await simulateWorkflow(workflow)
      setResult(simResult)
    } catch (error) {
      setResult({
        success: false,
        steps: [],
        errors: ["Failed to run simulation"],
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-4 h-full overflow-y-auto">
      <h2 className="text-lg font-semibold text-foreground">Test Workflow</h2>

      <Button
        onClick={handleTest}
        disabled={loading || workflow.nodes.length === 0}
        className="w-full bg-accent-green hover:bg-accent-green/90 text-foreground gap-2"
      >
        {loading ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Running...
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            Run Simulation
          </>
        )}
      </Button>

      {result && (
        <div className="space-y-4">
          {/* Result summary */}
          <Card
            className={`p-4 border-2 ${
              result.success ? "border-accent-green/30 bg-accent-green/10" : "border-accent-red/30 bg-accent-red/10"
            }`}
          >
            <div className="flex items-start gap-3">
              {result.success ? (
                <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-accent-red flex-shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-medium text-sm">{result.success ? "Simulation Successful" : "Simulation Failed"}</p>
                <p className="text-xs text-text-secondary mt-1">{result.steps.length} steps executed</p>
              </div>
            </div>
          </Card>

          {/* Errors */}
          {result.errors.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-accent-red">Issues:</p>
              {result.errors.map((error, idx) => (
                <div key={idx} className="text-xs text-text-secondary bg-card p-2 rounded border border-border">
                  {error}
                </div>
              ))}
            </div>
          )}

          {/* Execution steps */}
          {result.steps.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Execution Timeline:</p>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {result.steps.map((step, idx) => (
                  <div key={idx} className="text-xs bg-card p-2 rounded border border-border">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-accent-green flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{step.nodeLabel}</p>
                        <p className="text-text-secondary">{step.message}</p>
                        <p className="text-text-tertiary mt-1">{new Date(step.timestamp).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!result && !loading && workflow.nodes.length === 0 && (
        <Card className="p-4 border border-dashed border-border text-center">
          <p className="text-sm text-text-secondary">Create a workflow to test</p>
        </Card>
      )}
    </div>
  )
}
