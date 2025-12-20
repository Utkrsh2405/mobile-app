'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function addSection(pageId: string, type: string, content: string) {
  const maxOrder = await prisma.section.findFirst({
    where: { pageId },
    orderBy: { order: 'desc' },
    select: { order: true }
  })

  const newOrder = (maxOrder?.order ?? -1) + 1

  await prisma.section.create({
    data: {
      pageId,
      type,
      content,
      order: newOrder
    }
  })

  revalidatePath(`/admin/pages/${pageId}`)
}

export async function deleteSection(id: string, pageId: string) {
  await prisma.section.delete({
    where: { id }
  })
  revalidatePath(`/admin/pages/${pageId}`)
}

export async function updateSection(id: string, pageId: string, content: string) {
    await prisma.section.update({
        where: { id },
        data: { content }
    })
    revalidatePath(`/admin/pages/${pageId}`)
}

export async function getPageWithSections(id: string) {
  return await prisma.page.findUnique({
    where: { id },
    include: {
      sections: {
        orderBy: { order: 'asc' }
      }
    }
  })
}