'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { addSection, deleteSection, updateSection } from "@/lib/section-actions"
import { Trash2, Save, Code, Type, Image as ImageIcon } from "lucide-react"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

interface Section {
    id: string
    type: string
    content: string
    order: number
}

export default function SectionEditor({ pageId, sections }: { pageId: string, sections: Section[] }) {
    const [isAdding, setIsAdding] = useState(false)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Page Sections</h3>
                <Dialog open={isAdding} onOpenChange={setIsAdding}>
                    <DialogTrigger asChild>
                        <Button>Add Section</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Section</DialogTitle>
                            <DialogDescription>
                                Choose the type of section you want to add.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-4 py-4">
                            <Button variant="outline" className="h-24 flex-col gap-2" onClick={() => {
                                addSection(pageId, 'TEXT', '<h2>New Text Section</h2><p>Edit this content...</p>')
                                setIsAdding(false)
                            }}>
                                <Type className="h-6 w-6" />
                                Rich Text
                            </Button>
                            <Button variant="outline" className="h-24 flex-col gap-2" onClick={() => {
                                addSection(pageId, 'CUSTOM_CODE', '<div class="my-custom-section">\n  <!-- Your HTML here -->\n</div>')
                                setIsAdding(false)
                            }}>
                                <Code className="h-6 w-6" />
                                Custom Code
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="space-y-4">
                {sections.map((section) => (
                    <SectionItem key={section.id} section={section} pageId={pageId} />
                ))}
                {sections.length === 0 && (
                    <div className="text-center py-12 border-2 border-dashed rounded-lg text-muted-foreground">
                        No sections yet. Add one to start building your page.
                    </div>
                )}
            </div>
        </div>
    )
}

function SectionItem({ section, pageId }: { section: Section, pageId: string }) {
    const [content, setContent] = useState(section.content)
    const [isEditing, setIsEditing] = useState(false)

    const handleSave = async () => {
        await updateSection(section.id, pageId, content)
        setIsEditing(false)
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                    {section.type === 'CUSTOM_CODE' ? <Code className="h-4 w-4" /> : <Type className="h-4 w-4" />}
                    {section.type === 'CUSTOM_CODE' ? 'Custom Code Section' : 'Text Section'}
                </CardTitle>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => deleteSection(section.id, pageId)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <Textarea 
                        value={content} 
                        onChange={(e) => setContent(e.target.value)} 
                        className="font-mono text-sm min-h-[150px]"
                        placeholder="Enter your HTML/Content here..."
                    />
                    <div className="flex justify-end">
                        <Button size="sm" onClick={handleSave} disabled={content === section.content}>
                            <Save className="mr-2 h-4 w-4" />
                            Save Changes
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}