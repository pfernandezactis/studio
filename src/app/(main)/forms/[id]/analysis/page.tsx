import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { mockFormDetails, mockResponses } from "@/lib/mock-data"
import AnalysisTabs from "@/components/analysis-tabs"

export default function AnalysisPage({ params }: { params: { id: string } }) {
  const formName = "Encuesta de Satisfacción Ciudadana"
  const question = mockFormDetails[params.id]?.[0]
  const responses = mockResponses[params.id as keyof typeof mockResponses]

  return (
    <div className="space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Panel de Control</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{formName} - Análisis</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Respuestas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{responses?.individual.length ?? 0}</div>
          </CardContent>
        </Card>
        <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa de Completitud</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.5%</div>
          </CardContent>
        </Card>
      </div>
      <AnalysisTabs question={question} responses={responses} />
    </div>
  )
}
