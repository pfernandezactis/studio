import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import PageHeader from "@/components/page-header"
import { mockForms } from "@/lib/mock-data"
import FormCard from "@/components/form-card"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Mis Formularios">
        <Button asChild>
          <Link href="/forms/new/edit">
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Formulario
          </Link>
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
