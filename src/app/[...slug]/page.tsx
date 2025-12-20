import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { notFound } from "next/navigation"

async function getPage(slug: string) {
  return await prisma.page.findUnique({
    where: { slug },
    include: {
      sections: {
        orderBy: { order: 'asc' }
      }
    }
  })
}

async function getSiteConfig() {
    const config = await prisma.siteConfig.findMany()
    return config.reduce((acc, curr) => {
      acc[curr.key] = curr.value
      return acc
    }, {} as Record<string, string>)
}

export default async function DynamicPage({ params }: { params: { slug: string[] } }) {
  // Handle homepage (empty slug) or other pages
  const slugPath = params.slug ? params.slug.join('/') : ''
  
  // If slug is empty, we might want to look for a 'home' or 'index' page, 
  // or handle it specifically. For now, let's assume 'home' if empty.
  const targetSlug = slugPath || 'home'

  const page = await getPage(targetSlug)
  const config = await getSiteConfig()

  if (!page || !page.published) {
    notFound()
  }

  const navbarLinks = config.navbar ? JSON.parse(config.navbar) : []

  return (
    <div className="min-h-screen flex flex-col">
        {/* Navbar */}
        <header className="border-b">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="font-bold text-xl">
                    {config.logo ? (
                        <img src={config.logo} alt="Logo" className="h-8" />
                    ) : (
                        <span>Agency</span>
                    )}
                </div>
                <nav className="flex gap-6">
                    {navbarLinks.map((link: any, i: number) => (
                        <Link key={i} href={link.href} className="text-sm font-medium hover:underline">
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
            {page.sections.map((section) => (
                <div key={section.id} dangerouslySetInnerHTML={{ __html: section.content }} />
            ))}
        </main>

        {/* Footer */}
        <footer className="border-t py-8">
            <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                <div dangerouslySetInnerHTML={{ __html: config.footer || '' }} />
            </div>
        </footer>
    </div>
  )
}