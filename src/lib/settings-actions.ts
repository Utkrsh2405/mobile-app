'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function updateSiteConfig(formData: FormData) {
  const logo = formData.get('logo') as string
  const navbar = formData.get('navbar') as string
  const footer = formData.get('footer') as string

  if (logo) {
    await prisma.siteConfig.upsert({
      where: { key: 'logo' },
      update: { value: logo },
      create: { key: 'logo', value: logo },
    })
  }

  if (navbar) {
    await prisma.siteConfig.upsert({
      where: { key: 'navbar' },
      update: { value: navbar },
      create: { key: 'navbar', value: navbar },
    })
  }

  if (footer) {
    await prisma.siteConfig.upsert({
      where: { key: 'footer' },
      update: { value: footer },
      create: { key: 'footer', value: footer },
    })
  }

  revalidatePath('/admin/settings')
}

export async function getSiteConfig() {
  const config = await prisma.siteConfig.findMany()
  return config.reduce((acc, curr) => {
    acc[curr.key] = curr.value
    return acc
  }, {} as Record<string, string>)
}