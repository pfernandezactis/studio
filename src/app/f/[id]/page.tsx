
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import * as React from "react";
import { mockForms, mockFormDetails, type Form, type Question } from "@/lib/mock-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function renderFormControl(question: Question) {
  switch (question.type) {
    case "short-text":
      return <Input id={question.id} placeholder="Tu respuesta" />;
    case "long-text":
      return <Textarea id={question.id} placeholder="Tu respuesta" />;
    case "multiple-choice":
      return (
        <RadioGroup id={question.id} className="space-y-2">
          {question.options?.map((opt) => (
            <div key={opt} className="flex items-center space-x-2">
              <RadioGroupItem value={opt} id={`${question.id}-${opt}`} />
              <Label htmlFor={`${question.id}-${opt}`} className="font-normal">
                {opt}
              </Label>
            </div>
          ))}
        </RadioGroup>
      );
    case "checkboxes":
      return (
        <div id={question.id} className="space-y-2">
          {question.options?.map((opt) => (
            <div key={opt} className="flex items-center space-x-2">
              <Checkbox id={`${question.id}-${opt}`} />
              <Label htmlFor={`${question.id}-${opt}`} className="font-normal">
                {opt}
              </Label>
            </div>
          ))}
        </div>
      );
    case "select":
      return (
        <Select>
          <SelectTrigger id={question.id}>
            <SelectValue placeholder="Selecciona una opción" />
          </SelectTrigger>
          <SelectContent>
            {question.options?.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    default:
      return null;
  }
}

export default function PublicFormPage() {
  const params = useParams<{ id: string }>();

  const [form, setForm] = React.useState<Form & { questions?: Question[] } | null | undefined>(undefined);
  const [questions, setQuestions] = React.useState<Question[]>([]);

  React.useEffect(() => {
    if (params.id) {
        const savedDataString = localStorage.getItem(`form-data-${params.id}`);
        if (savedDataString) {
            const savedData = JSON.parse(savedDataString);
            setForm(savedData);
            setQuestions(savedData.questions ?? []);
        } else {
            // Fallback to mock data
            const mockForm = mockForms.find((f) => f.id === params.id);
            if (mockForm) {
                const mockQuestions = mockFormDetails[params.id as keyof typeof mockFormDetails];
                setForm(mockForm);
                setQuestions(mockQuestions ?? []);
            } else {
                setForm(null);
            }
        }
    }
  }, [params.id]);


  if (form === undefined) {
    return (
        <Card className="w-full max-w-2xl bg-card/80 backdrop-blur-sm border-white/20 shadow-soft">
            <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full mt-2" />
            </CardHeader>
            <CardContent className="space-y-8 mt-6">
                <div className="grid w-full items-center gap-3">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-10 w-full" />
                </div>
                <div className="grid w-full items-center gap-3">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-20 w-full" />
                </div>
                 <Skeleton className="h-12 w-full sm:w-40" />
            </CardContent>
        </Card>
    );
  }


  if (!form || !questions || form.status === "draft") {
    return (
      <Card className="w-full max-w-2xl bg-card/80 backdrop-blur-sm border-white/20 shadow-soft p-8 text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Formulario no encontrado</CardTitle>
          <CardDescription>
            El formulario que buscas no existe o no está disponible.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/">Volver al inicio</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (form.status === "paused") {
    return (
      <Card className="w-full max-w-2xl bg-card/80 backdrop-blur-sm border-white/20 shadow-soft p-8 text-center">
        <CardHeader>
          <div className="w-fit mx-auto bg-amber-100 p-3 rounded-full">
            <AlertCircle className="h-8 w-8 text-amber-500" />
          </div>
          <CardTitle className="mt-4">Formulario en pausa</CardTitle>
          <CardDescription className="max-w-md mx-auto">
            El formulario &quot;{form.title}&quot; no está aceptando respuestas en este
            momento. Por favor, inténtalo más tarde.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl bg-card/80 backdrop-blur-sm border-white/20 shadow-soft">
      <CardHeader>
        <CardTitle className="text-3xl">{form.title}</CardTitle>
        {form.description && (
          <CardDescription>{form.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <form className="space-y-8 mt-6">
          {questions.map((q) => (
            <div key={q.id} className="grid w-full items-center gap-3">
              <Label htmlFor={q.id} className="text-base">
                {q.label}
              </Label>
              {renderFormControl(q)}
            </div>
          ))}
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Enviar respuestas
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
