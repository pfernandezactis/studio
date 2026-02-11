"use client"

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
import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"
import type { Question, mockResponses } from "@/lib/mock-data"

const ResponseChart = dynamic(() => import("@/components/response-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-[250px] w-full" />,
})

type Responses = (typeof mockResponses)["form-1"]

export default function AnalysisTabs({
  question,
  responses,
}: {
  question?: Question
  responses?: Responses
}) {
  return (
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
                    <TableCell className="text-muted-foreground">
                      {response.answers.q2 || "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
