import SectionEditor from "@/components/admin/section-editor"
import { getPageWithSections } from "@/lib/section-actions"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default async function EditPagePage({ params }: { params: { id: string } }) {
  const page = await getPageWithSections(params.id)

  if (!page) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/pages">
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <div>
            <h3 className="text-lg font-medium">Edit Page: {page.title}</h3>
            <p className="text-sm text-muted-foreground">
            /{page.slug}
            </p>
        </div>
      </div>
      
      <SectionEditor pageId={page.id} sections={page.sections} />
    </div>
  )
}