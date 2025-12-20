'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateSiteConfig } from "@/lib/settings-actions"
import { useFormStatus } from "react-dom"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Saving..." : "Save Changes"}
    </Button>
  )
}

export default function SettingsForm({ config }: { config: Record<string, string> }) {
  return (
    <form action={updateSiteConfig} className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Logo</CardTitle>
          <CardDescription>URL to your website logo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <Label htmlFor="logo">Logo URL</Label>
            <Input id="logo" name="logo" defaultValue={config.logo} placeholder="https://example.com/logo.png" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Navbar Links</CardTitle>
          <CardDescription>JSON configuration for navbar links</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <Label htmlFor="navbar">Navbar JSON</Label>
            <Textarea 
                id="navbar" 
                name="navbar" 
                defaultValue={config.navbar || '[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}]'} 
                className="font-mono"
                rows={5}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Footer Content</CardTitle>
          <CardDescription>HTML or Text for the footer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <Label htmlFor="footer">Footer Content</Label>
            <Textarea 
                id="footer" 
                name="footer" 
                defaultValue={config.footer || '© 2024 Agency Name. All rights reserved.'} 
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