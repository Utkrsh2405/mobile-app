'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPage } from "@/lib/page-actions"
import { useFormStatus } from "react-dom"
import Link from "next/link"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Creating..." : "Create Page"}
    </Button>
  )
}

export default function NewPageForm() {
  return (
    <form action={createPage} className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Create New Page</h3>
        <Link href="/admin/pages">
            <Button variant="outline">Cancel</Button>
        </Link>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Page Details</CardTitle>
          <CardDescription>Basic information about the page</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Page Title</Label>
            <Input id="title" name="title" placeholder="About Us" required />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="slug">URL Slug</Label>
            <div className="flex items-center gap-2">
                <span className="text-muted-foreground">/</span>
                <Input id="slug" name="slug" placeholder="about-us" required />
            </div>
            <p className="text-xs text-muted-foreground">The URL path for this page.</p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="metaDescription">Meta Description</Label>
            <Textarea 
                id="metaDescription" 
                name="metaDescription" 
                placeholder="Brief description for SEO..." 
                rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  )
}