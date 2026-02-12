"use client";

import * as React from "react"
import { useSearchParams } from "next/navigation"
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
import { mockResponses, type Form, type Question } from "@/lib/mock-data"
import AnalysisTabs from "@/components/analysis-tabs"
import { Skeleton } from "@/components/ui/skeleton";

function AnalysisPageSkeleton() {
    return (
    <div className="space-y-6">
       <Skeleton className="h-6 w-1/2" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-8 w-1/4" />
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-8 w-1/4" />
                </CardContent>
            </Card>
        </div>
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96 w-full" />
    </div>
    )
}


export default function AnalysisPage({ params }: { params: { id: string } }) {
  const [form, setForm] = React.useState<(Form & { questions: Question[] }) | null>(null)
  const searchParams = useSearchParams();
  
  const from = searchParams.get('from');
  const breadcrumbLink = from === 'results' ? '/results' : '/dashboard';
  const breadcrumbText = from === 'results' ? 'Resultados' : 'Panel de Control';

  React.useEffect(() => {
    if (params.id) {
        const savedDataString = localStorage.getItem(`form-data-${params.id}`);
        if (savedDataString) {
            setForm(JSON.parse(savedDataString));
        }
    }
  }, [params.id]);

  // Responses are only available for mock forms for now
  const responses = mockResponses[params.id as keyof typeof mockResponses]

  if (!form) {
    return <AnalysisPageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href={breadcrumbLink}>{breadcrumbText}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{form.title} - Análisis</BreadcrumbPage>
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
            <div className="text-2xl font-bold">{form.responseCount}</div>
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
      <AnalysisTabs questions={form.questions} responses={responses} />
    </div>
  )
}
