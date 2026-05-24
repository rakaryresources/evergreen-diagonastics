import Link from "next/link"
import { ExternalLink, ShieldAlert, ShieldCheck } from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "./status-badge"
import type { EmployeeSummary } from "../../lib/types/types"

type Props = {
  employee: EmployeeSummary
  actionLoading: boolean
  onToggleStatus: (id: string) => void
}

export function EmployeeCard({ employee, actionLoading, onToggleStatus }: Props) {
  return (
    <Card>
      <CardHeader className="py-3 px-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-sm font-medium">
              <Link
                href={`/admin/employees/${employee.id}`}
                className="hover:underline inline-flex items-center gap-1"
              >
                {employee.firstName}
                {employee.middleName ? ` ${employee.middleName}` : ""}
                {" "}{employee.lastName}
                <ExternalLink className="size-3 text-muted-foreground" />
              </Link>
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              {employee.email ?? employee.phone}
            </p>
          </div>
          <StatusBadge status={employee.status} />
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-3 pt-0">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Joined: {new Date(employee.createdAt).toLocaleDateString()}</span>
          <Button
            size="xs"
            variant={employee.status === "ACTIVE" ? "destructive" : "default"}
            disabled={actionLoading}
            onClick={() => onToggleStatus(employee.id)}
          >
            {employee.status === "ACTIVE" ? (
              <ShieldAlert data-icon="inline-start" />
            ) : (
              <ShieldCheck data-icon="inline-start" />
            )}
            {actionLoading ? "..." : employee.status === "ACTIVE" ? "Suspend" : "Activate"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
