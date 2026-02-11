import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

import { Share2, GripVertical, Trash2, PlusCircle } from "lucide-react"

export default function FormEditorPage({ params }: { params: { id: string } }) {
  const formName = "Encuesta de Satisfacción Ciudadana"

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between mb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Panel de Control</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{formName}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="publish-switch">Publicar</Label>
            <Switch id="publish-switch" defaultChecked />
          </div>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Compartir
          </Button>
        </div>
      </header>

      <div className="grid md:grid-cols-[280px_1fr] gap-8 flex-1">
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Controles de Campos</CardTitle>
                    <CardDescription>Arrastra y suelta campos en tu formulario.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-1">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Campos de Texto</AccordionTrigger>
                            <AccordionContent className="grid gap-2">
                                <Button variant="outline" className="justify-start">Texto corto</Button>
                                <Button variant="outline" className="justify-start">Texto largo</Button>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Opciones</AccordionTrigger>
                            <AccordionContent className="grid gap-2">
                                <Button variant="outline" className="justify-start">Opción Múltiple</Button>
                                <Button variant="outline" className="justify-start">Casillas de Verificación</Button>
                                <Button variant="outline" className="justify-start">Lista Desplegable</Button>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>
        </div>

        <div className="bg-muted/50 p-6 rounded-lg border border-dashed">
            <div className="max-w-3xl mx-auto space-y-6">
                <h1 className="text-4xl font-bold">{formName}</h1>
                <p className="text-muted-foreground">Vista previa de tu formulario.</p>
                
                <Card className="bg-card shadow-soft">
                    <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                             <GripVertical className="h-6 w-6 text-muted-foreground mt-2 cursor-grab"/>
                             <div className="flex-1 space-y-2">
                                <Label htmlFor="q1">¿Cuál es su nivel de satisfacción con los servicios municipales?</Label>
                                <Input id="q1" placeholder="Respuesta de opción múltiple" readOnly />
                             </div>
                             <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-muted-foreground" /></Button>
                        </div>
                    </CardContent>
                </Card>

                 <Card className="bg-card shadow-soft">
                    <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                             <GripVertical className="h-6 w-6 text-muted-foreground mt-2 cursor-grab"/>
                             <div className="flex-1 space-y-2">
                                <Label htmlFor="q2">¿Qué aspectos podríamos mejorar? (Opcional)</Label>
                                <Textarea id="q2" placeholder="Respuesta de texto largo" readOnly />
                             </div>
                             <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-muted-foreground" /></Button>
                        </div>
                    </CardContent>
                </Card>

                <Button variant="outline" className="w-full">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Añadir Pregunta
                </Button>
            </div>
        </div>
      </div>
    </div>
  )
}
