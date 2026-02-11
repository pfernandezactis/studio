
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import PageHeader from "@/components/page-header"
import { type Form } from "@/lib/mock-data"
import FormCard from "@/components/form-card"
import { useRouter } from "next/navigation"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { initializeFormData, loadFormsFromStorage } from "@/lib/data-manager"

function FormCardSkeleton() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-8 w-8" />
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-6 w-20 rounded-full" />
      </CardFooter>
    </Card>
  )
}

export default function DashboardPage() {
  const router = useRouter()
  const [forms, setForms] = React.useState<Form[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [formToDelete, setFormToDelete] = React.useState<Form | null>(null)

  React.useEffect(() => {
    // On initial load, ensure localStorage is seeded with mock data if it's the first time.
    initializeFormData()

    // Then, load all forms directly from localStorage. This is the single source of truth.
    const allForms = loadFormsFromStorage()
    setForms(allForms)
    setIsLoading(false)
  }, []) // Empty dependency array ensures this runs only once on mount.

  const handleDeleteForm = () => {
    if (!formToDelete) return
    const idToDelete = formToDelete.id

    // First, remove the data from the persistent storage.
    localStorage.removeItem(`form-data-${idToDelete}`)

    // Then, close the dialog. This will start its closing animation.
    setFormToDelete(null)

    // Wait for the dialog's closing animation (approx. 200ms) to complete
    // before removing the card from the DOM. This prevents the UI from freezing
    // by ensuring the animation finishes before the underlying content changes.
    // A 300ms delay provides a safe buffer.
    setTimeout(() => {
      setForms((prevForms) =>
        prevForms.filter((form) => form.id !== idToDelete)
      )
    }, 300)
  }

  const handleInitiateDelete = (form: Form) => {
    setFormToDelete(form)
  }

  const handleCreateForm = () => {
    const newId = `form-${Date.now()}`
    router.push(`/forms/${newId}/edit`)
  }

  return (
    <>
      <PageHeader title="Mis Formularios">
        <Button onClick={handleCreateForm}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Crear Formulario
        </Button>
      </PageHeader>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <FormCardSkeleton key={index} />
          ))
        ) : (
          forms.map((form) => (
            <FormCard
              key={form.id}
              form={form}
              onInitiateDelete={handleInitiateDelete}
            />
          ))
        )}
      </div>

      <AlertDialog
        open={!!formToDelete}
        onOpenChange={(open) => {
          if (!open) {
            // This handles closing the dialog via Cancel, Escape, or clicking outside.
            setFormToDelete(null)
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Esto eliminará permanentemente el
              formulario &quot;{formToDelete?.title}&quot; y todos sus datos.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteForm}
              className="bg-destructive hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
