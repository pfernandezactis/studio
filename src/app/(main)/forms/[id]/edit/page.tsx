"use client"

import * as React from "react"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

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
import { mockForms, mockFormDetails, type Question } from "@/lib/mock-data"

function renderQuestionInput(question: Question) {
  switch (question.type) {
    case "long-text":
      return (
        <Textarea
          id={question.id}
          placeholder="Respuesta de texto largo"
          readOnly
        />
      )
    case "multiple-choice":
      return (
        <Input
          id={question.id}
          placeholder="Respuesta de opción múltiple"
          readOnly
        />
      )
    default:
      return <Input id={question.id} placeholder="Respuesta" readOnly />
  }
}

function QuestionCard({ question }: { question: Question }) {
  return (
    <Card className="bg-card shadow-lg">
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <div
            className="mt-2 cursor-grabbing touch-none"
          >
            <GripVertical className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor={question.id}>{question.label}</Label>
            {renderQuestionInput(question)}
          </div>
          <Button variant="ghost" size="icon">
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function SortableQuestionCard({ question }: { question: Question }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: question.id })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : "auto",
    opacity: isDragging ? 0 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <Card className="bg-card shadow-soft">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div
              {...listeners}
              className="mt-2 cursor-grab active:cursor-grabbing touch-none"
            >
              <GripVertical className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="flex-1 space-y-2">
              <Label htmlFor={question.id}>{question.label}</Label>
              {renderQuestionInput(question)}
            </div>
            <Button variant="ghost" size="icon">
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DraggableFieldButton({ fieldType, children }: { fieldType: string, children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
      id: `field-control-${fieldType}`,
  });

  return (
      <Button
          ref={setNodeRef}
          variant="outline"
          className="justify-start"
          {...listeners}
          {...attributes}
      >
          {children}
      </Button>
  );
}

const EmptyFormCanvas = () => {
  const { setNodeRef } = useDroppable({ id: 'form-canvas-droppable-empty' });
  return (
      <div ref={setNodeRef} className="py-20 flex flex-col items-center justify-center text-center">
        <p className="text-muted-foreground">Formulario vacío.</p>
        <p className="text-sm text-muted-foreground">
          Arrastra un control de campo para empezar.
        </p>
      </div>
  );
}

const typeLabels: Record<string, string> = {
  'short-text': "Texto corto",
  'long-text': "Texto largo",
  'multiple-choice': "Opción Múltiple",
  'checkboxes': "Casillas de Verificación",
  'select': "Lista Desplegable"
};

export default function FormEditorPage({ params }: { params: { id: string } }) {
  const isNewForm = params.id === "new"
  const form = isNewForm ? null : mockForms.find((f) => f.id === params.id)
  const formName =
    isNewForm ? "Nuevo Formulario" : form?.title ?? "Editar Formulario"

  const [questions, setQuestions] = React.useState<Question[]>([])
  const [activeId, setActiveId] = React.useState<string | null>(null)

  React.useEffect(() => {
    setQuestions(isNewForm ? [] : mockFormDetails[params.id] ?? [])
  }, [isNewForm, params.id])

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  function handleDragStart(event: DragStartEvent) {
    setActiveId(event.active.id.toString());
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null);
    const { active, over } = event;

    if (!over) return;
    
    const activeId = active.id.toString();
    const overId = over.id.toString();

    const isAddingNewField = activeId.startsWith('field-control-');

    if (isAddingNewField) {
        const fieldType = activeId.replace('field-control-', '') as Question['type'];

        const newQuestion: Question = {
            id: `q_${Date.now()}`,
            type: fieldType,
            label: `Nueva pregunta: ${typeLabels[fieldType] || 'Campo'}`,
            options: ['multiple-choice', 'checkboxes', 'select'].includes(fieldType) ? ['Opción 1'] : undefined,
        };

        if (overId === 'form-canvas-droppable-empty') {
            setQuestions([newQuestion]);
            return;
        }
        
        const overIsQuestion = questions.some(q => q.id === overId);
        if (overIsQuestion) {
             setQuestions((currentQuestions) => {
                const overIndex = currentQuestions.findIndex((q) => q.id === overId);
                const newItems = [...currentQuestions];
                if (overIndex !== -1) {
                  newItems.splice(overIndex + 1, 0, newQuestion);
                } else {
                  newItems.push(newQuestion)
                }
                return newItems;
            });
            return;
        } else {
           setQuestions((currentQuestions) => [...currentQuestions, newQuestion]);
        }
    }
    
    const isSorting = questions.some(q => q.id === activeId);
    if (isSorting && active.id !== over.id) {
         const oldIndex = questions.findIndex((item) => item.id === active.id);
         const newIndex = questions.findIndex((item) => item.id === over.id);

         if (oldIndex > -1 && newIndex > -1) {
             setQuestions((items) => arrayMove(items, oldIndex, newIndex));
         }
    }
  }

  function renderOverlayContent() {
    if (!activeId) return null;

    const activeQuestion = questions.find((q) => q.id === activeId);
    if (activeQuestion) {
        return <QuestionCard question={activeQuestion} />;
    }

    const isFieldControl = activeId.startsWith('field-control-');
    if (isFieldControl) {
        const fieldType = activeId.replace('field-control-', '');
        const label = typeLabels[fieldType as keyof typeof typeLabels];
        return (
            <Button variant="outline" className="justify-start bg-card shadow-lg">
                {label}
            </Button>
        );
    }

    return null;
  }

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
            <Switch
              id="publish-switch"
              defaultChecked={!isNewForm && form?.status === "published"}
            />
          </div>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Compartir
          </Button>
        </div>
      </header>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid md:grid-cols-[280px_1fr] gap-8 flex-1">
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Controles de Campos</CardTitle>
                <CardDescription>
                  Arrastra y suelta campos en tu formulario.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible defaultValue="item-1">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Campos de Texto</AccordionTrigger>
                    <AccordionContent className="grid gap-2">
                      <DraggableFieldButton fieldType="short-text">Texto corto</DraggableFieldButton>
                      <DraggableFieldButton fieldType="long-text">Texto largo</DraggableFieldButton>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Opciones</AccordionTrigger>
                    <AccordionContent className="grid gap-2">
                      <DraggableFieldButton fieldType="multiple-choice">Opción Múltiple</DraggableFieldButton>
                      <DraggableFieldButton fieldType="checkboxes">Casillas de Verificación</DraggableFieldButton>
                      <DraggableFieldButton fieldType="select">Lista Desplegable</DraggableFieldButton>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          <div className="bg-muted/50 p-6 rounded-lg border border-dashed">
            <div className="max-w-3xl mx-auto space-y-6">
              <h1 className="text-4xl font-bold">{formName}</h1>
              <p className="text-muted-foreground">
                {isNewForm
                  ? "Comienza a construir tu formulario."
                  : "Vista previa de tu formulario."}
              </p>

                <SortableContext
                  items={questions.map((q) => q.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-6">
                    {questions.length > 0 ? (
                      questions.map((q) => (
                        <SortableQuestionCard key={q.id} question={q} />
                      ))
                    ) : (
                      <EmptyFormCanvas />
                    )}
                  </div>
                </SortableContext>

              <Button variant="outline" className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" />
                Añadir Pregunta
              </Button>
            </div>
          </div>
        </div>
        <DragOverlay>
          {renderOverlayContent()}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
