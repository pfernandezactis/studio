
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
import { initializeFormData, loadFormsFromStorage } from "@/lib/data-manager"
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

  // 👇 NUEVO: Estado para controlar el diálogo
  const [formToDelete, setFormToDelete] = React.useState<Form | null>(null)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  React.useEffect(() => {
    initializeFormData()
    const allForms = loadFormsFromStorage()
    setForms(allForms)
    setIsLoading(false)
  }, [])

  // 👇 MODIFICADO: Solo abre el diálogo, no elimina aún
  const handleDeleteRequest = React.useCallback((form: Form) => {
    setFormToDelete(form)
    setDialogOpen(true)
  }, [])

  // 👇 NUEVO: Confirmación real — espera cierre del diálogo antes de eliminar
  const handleConfirmDelete = React.useCallback(() => {
    setDialogOpen(false)
    // ⚠️ El setTimeout permite que el diálogo se desmonte limpiamente
    // antes de mutar el DOM/estado, evitando el "velo congelado"
    setTimeout(() => {
      if (formToDelete) {
        localStorage.removeItem(`form-data-${formToDelete.id}`)
        setForms((prev) => prev.filter((f) => f.id !== formToDelete.id))
        setFormToDelete(null)
      }
    }, 100)
  }, [formToDelete])

  // 👇 NUEVO: Cancelar limpia todo correctamente
  const handleCancelDelete = React.useCallback(() => {
    setDialogOpen(false)
    setTimeout(() => setFormToDelete(null), 100)
  }, [])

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
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <FormCardSkeleton key={index} />
            ))
          : forms.map((form) => (
              <FormCard
                key={form.id}
                form={form}
                onDeleteRequest={handleDeleteRequest} // 👈 apunta al nuevo handler
              />
            ))}
      </div>

      {/* 👇 NUEVO: Diálogo de confirmación controlado desde el padre */}
      <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar formulario?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El formulario{" "}
              <strong>"{formToDelete?.title}"</strong> será eliminado permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancelDelete}>
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete}>
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
