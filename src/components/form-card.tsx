import * as React from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, BarChart3, Share2, Trash2 } from "lucide-react";
import type { Form } from "@/lib/mock-data";
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { useRouter } from "next/navigation";

type FormCardProps = {
  form: Form;
  onInitiateDelete: (form: Form) => void;
};

function FormCard({ form, onInitiateDelete }: FormCardProps) {
  const router = useRouter();
  const creationDate = format(parseISO(form.createdAt), "dd 'de' MMMM, yyyy", { locale: es });

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Do not navigate if clicking on any interactive element inside the card
    if ((e.target as HTMLElement).closest('a, button, [role="menuitem"]')) {
        return;
    }
    router.push(`/forms/${form.id}/edit`);
  };

  return (
    <>
      <Card onClick={handleCardClick} className="flex flex-col bg-card/80 backdrop-blur-sm border-white/20 shadow-soft cursor-pointer hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-base font-semibold leading-snug">{form.title}</CardTitle>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end"
            >
              <DropdownMenuItem asChild>
                  <Link href={`/forms/${form.id}/analysis`}><BarChart3 className="mr-2 h-4 w-4" /> Analizar</Link>
              </DropdownMenuItem>
              <DropdownMenuItem><Share2 className="mr-2 h-4 w-4" /> Compartir</DropdownMenuItem>
              <DropdownMenuItem 
                className="text-destructive focus:text-destructive-foreground focus:bg-destructive"
                onSelect={(e) => { 
                  e.preventDefault();
                  onInitiateDelete(form);
                }}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="text-sm text-muted-foreground space-y-2">
              <p>Respuestas: <span className="font-medium text-foreground">{form.responseCount}</span></p>
              <p>Creado: <span className="font-medium text-foreground">{creationDate}</span></p>
          </div>
        </CardContent>
        <CardFooter>
        {form.status === "published" && (
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800">Publicado</Badge>
          )}
          {form.status === "draft" && (
            <Badge variant="outline">Borrador</Badge>
          )}
          {form.status === "paused" && (
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800">Pausado</Badge>
          )}
        </CardFooter>
      </Card>
    </>
  );
}

// Wrap the component in React.memo. This is a performance optimization that
// prevents the component from re-rendering if its props have not changed.
// This is key to fixing the overall application slowness.
export default React.memo(FormCard);
