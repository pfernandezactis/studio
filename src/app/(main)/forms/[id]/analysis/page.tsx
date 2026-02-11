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
  CardDescription,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockFormDetails, mockResponses } from "@/lib/mock-data"
import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"

const ResponseChart = dynamic(() => import("@/components/response-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-[250px] w-full" />,
})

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

      <Tabs defaultValue="summary">
        <TabsList>
          <TabsTrigger value="summary">Resumen</TabsTrigger>
          <TabsTrigger value="individual">Respuestas Individuales</TabsTrigger>
        </TabsList>
        <TabsContent value="summary" className="space-y-4">
          <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-soft">
            <CardHeader>
              <CardTitle>{question?.label}</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <ResponseChart data={responses?.summary.q1} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="individual">
          <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-soft">
            <CardHeader>
              <CardTitle>Respuestas Individuales</CardTitle>
              <CardDescription>
                Explora cada una de las respuestas enviadas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nivel de Satisfacción</TableHead>
                    <TableHead>Sugerencias</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {responses?.individual.map((response) => (
                    <TableRow key={response.id}>
                      <TableCell className="font-medium">{response.id}</TableCell>
                      <TableCell>{response.answers.q1}</TableCell>
                      <TableCell className="text-muted-foreground">{response.answers.q2 || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
