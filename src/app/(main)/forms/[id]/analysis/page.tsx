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
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function convertToCSV(questions: Question[], responses: any[]): string {
    if (!questions || questions.length === 0 || !responses || responses.length === 0) {
        return "";
    }

    const escapeCell = (cellValue: any): string => {
        let cell = String(cellValue ?? '');

        // If the cell contains a quote, a comma, or a newline, it needs to be quoted.
        const needsQuotes = cell.includes(',') || cell.includes('"') || cell.includes('\n') || cell.includes('\r');

        if (needsQuotes) {
            // Escape existing quotes by doubling them
            const escapedQuotes = cell.replace(/"/g, '""');
            // Wrap the entire cell in quotes
            return `"${escapedQuotes}"`;
        }

        return cell;
    };

    // Create header row
    const headerRow = questions.map(q => escapeCell(q.label)).join(',');

    // Create data rows
    const dataRows = responses.map(response => {
        return questions.map(q => {
            const answer = response.answers[q.id];
            if (Array.isArray(answer)) {
                return escapeCell(answer.join('; '));
            }
            return escapeCell(answer);
        }).join(',');
    });

    return [headerRow, ...dataRows].join('\n');
}

function AnalysisPageSkeleton() {
    return (
    <div className="space-y-6">
       <div className="flex items-start justify-between">
         <Skeleton className="h-6 w-1/2" />
         <Skeleton className="h-9 w-36" />
       </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
  const { toast } = useToast();
  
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

  const handleDownload = React.useCallback(() => {
    if (!form || !responses || !responses.individual || responses.individual.length === 0) {
        toast({
            variant: "destructive",
            title: "Sin datos",
            description: "No hay resultados para descargar para este formulario.",
        });
        return;
    }

    const csvData = convertToCSV(form.questions, responses.individual);
    if (!csvData) {
         toast({
            variant: "destructive",
            title: "Error de exportación",
            description: "No se pudo generar el archivo CSV. Verifique que el formulario tenga preguntas.",
        });
        return;
    }

    const blob = new Blob([`\uFEFF${csvData}`], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `resultados-${form.title.replace(/\s+/g, '_').toLowerCase()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [form, responses, toast]);

  if (!form) {
    return <AnalysisPageSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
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
        <Button onClick={handleDownload} disabled={!responses || responses.individual.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Descargar (CSV)
        </Button>
      </div>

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
      </div>
      <AnalysisTabs questions={form.questions} responses={responses} />
    </div>
  )
}
