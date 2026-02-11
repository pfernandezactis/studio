"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import PageHeader from "@/components/page-header"
import { mockForms, type Form } from "@/lib/mock-data"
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

  const loadForms = React.useCallback(() => {
    const allForms = new Map<string, Form>()
    mockForms.forEach((form) => allForms.set(form.id, form))
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith("form-data-")) {
        try {
          const savedData = JSON.parse(localStorage.getItem(key)!)
          if (
            savedData.id &&
            savedData.title &&
            savedData.createdAt &&
            savedData.status
          ) {
            allForms.set(savedData.id, savedData)
          }
        } catch (e) {
          console.error("Failed to parse form data from localStorage", e)
        }
      }
    }
    const sortedForms = Array.from(allForms.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    setForms(sortedForms)
    setIsLoading(false)
  }, [])

  React.useEffect(() => {
    loadForms()
  }, [loadForms])

  const handleDeleteForm = () => {
    if (!formToDelete) return

    // Remove from localStorage
    localStorage.removeItem(`form-data-${formToDelete.id}`)

    // Update state to remove the card from the UI
    setForms((prevForms) =>
      prevForms.filter((form) => form.id !== formToDelete.id)
    )

    // The dialog's onOpenChange will handle setting formToDelete to null
    // when the action button is clicked, which closes the dialog cleanly.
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
          if (!open) setFormToDelete(null)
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