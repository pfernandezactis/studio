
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
  
  // State for the delete confirmation dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false)
  const [formToDelete, setFormToDelete] = React.useState<Form | null>(null)

  React.useEffect(() => {
    initializeFormData()
    const allForms = loadFormsFromStorage()
    setForms(allForms)
    setIsLoading(false)
  }, [])

  // This effect is the key to the fix. It ensures that the `formToDelete` state,
  // which is used by the dialog's content, is only cleared *after* the dialog's
  // closing animation has completely finished. This prevents the race condition
  // that was causing the overlay to get stuck.
  React.useEffect(() => {
    if (!isDeleteDialogOpen) {
      const timer = setTimeout(() => {
        setFormToDelete(null)
      }, 300) // Animation duration is ~200ms, 300ms is a safe buffer
      return () => clearTimeout(timer)
    }
  }, [isDeleteDialogOpen])


  const handleInitiateDelete = (form: Form) => {
    setFormToDelete(form)
    setIsDeleteDialogOpen(true)
  }

  const handleDeleteForm = () => {
    if (!formToDelete) return
    
    const idToDelete = formToDelete.id

    // 1. Remove the data from persistent storage.
    localStorage.removeItem(`form-data-${idToDelete}`)
    
    // 2. Immediately start closing the dialog. This triggers its animation.
    // The `useEffect` above will handle cleaning up `formToDelete` state later.
    setIsDeleteDialogOpen(false)

    // 3. Defer the main list update to prevent UI conflicts with the dialog animation.
    // This removes the card from the DOM *after* the dialog has fully closed,
    // ensuring a clean and sequential process.
    setTimeout(() => {
      setForms((prevForms) =>
        prevForms.filter((form) => form.id !== idToDelete)
      )
    }, 300)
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
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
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
