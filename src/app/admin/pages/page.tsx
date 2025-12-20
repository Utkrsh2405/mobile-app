import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getPages, deletePage, togglePublishPage } from "@/lib/page-actions"
import { PlusCircle, Trash2, Edit, Eye, EyeOff } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default async function PagesPage() {
  const pages = await getPages()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Pages</h3>
          <p className="text-sm text-muted-foreground">
            Manage your website pages and their content.
          </p>
        </div>
        <Link href="/admin/pages/new">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Page
          </Button>
        </Link>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pages.map((page) => (
              <TableRow key={page.id}>
                <TableCell className="font-medium">{page.title}</TableCell>
                <TableCell>/{page.slug}</TableCell>
                <TableCell>
                  <Badge variant={page.published ? "default" : "secondary"}>
                    {page.published ? "Published" : "Draft"}
                  </Badge>
                </TableCell>
                <TableCell>{page.updatedAt.toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <form action={async () => {
                        'use server'
                        await togglePublishPage(page.id, page.published)
                    }}>
                        <Button variant="ghost" size="icon" title={page.published ? "Unpublish" : "Publish"}>
                            {page.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        </Button>
                    </form>
                    <Link href={`/admin/pages/${page.id}`}>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <form action={async () => {
                        'use server'
                        await deletePage(page.id)
                    }}>
                        <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </form>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {pages.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No pages found. Create one to get started.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}