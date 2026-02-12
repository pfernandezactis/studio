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
  
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false)
  const [formToDelete, setFormToDelete] = React.useState<Form | null>(null)

  React.useEffect(() => {
    initializeFormData()
    const allForms = loadFormsFromStorage()
    setForms(allForms)
    setIsLoading(false)
  }, [])

  // This effect ensures that the formToDelete state is cleared after the
  // dialog has had time to animate closed, preventing content flicker.
  React.useEffect(() => {
    if (!isDeleteDialogOpen) {
      const timer = setTimeout(() => {
        setFormToDelete(null)
      }, 300) // A delay slightly longer than the dialog's close animation.
      return () => clearTimeout(timer)
    }
  }, [isDeleteDialogOpen])

  // Memoize this handler with useCallback to improve performance. This prevents
  // FormCard components from re-rendering unnecessarily, fixing the UI lag.
  const handleInitiateDelete = React.useCallback((form: Form) => {
    setFormToDelete(form)
    setIsDeleteDialogOpen(true)
  }, [])

  // This function is called when the user confirms the deletion.
  const handleDeleteForm = () => {
    if (!formToDelete) return
    
    // 1. Delete the data from persistent storage.
    localStorage.removeItem(`form-data-${formToDelete.id}`)
    
    // 2. Update the local UI state to remove the card immediately.
    setForms((prevForms) =>
      prevForms.filter((form) => form.id !== formToDelete.id)
    )
    // The dialog will close automatically because AlertDialogAction triggers onOpenChange(false).
    // The UI freeze is prevented by the `onCloseAutoFocus` prop on AlertDialogContent.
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
        {/*
          This is the critical fix for the UI freeze. It prevents the dialog
          from trying to return focus to an element that may have been unmounted
          (the delete button on the card), which would crash the browser's focus manager.
        */}
        <AlertDialogContent onCloseAutoFocus={(e) => e.preventDefault()}>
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
