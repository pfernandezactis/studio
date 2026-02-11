"use client"

import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import PageHeader from "@/components/page-header"
import { mockForms } from "@/lib/mock-data"
import FormCard from "@/components/form-card"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()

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
        {mockForms.map((form) => (
          <FormCard key={form.id} form={form} />
        ))}
      </div>
    </>
  )
}
