import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: { companyId: string } }
) {
  try {
    const company = await prisma.company.findUnique({
      where: { id: params.companyId },
      select: { name: true, website: true, description: true },
    })

    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 })
    }

    const jobs = await prisma.job.findMany({
      where: {
        companyId: params.companyId,
        status: 'PUBLISHED',
      },
      select: {
        id: true,
        title: true,
        department: true,
        location: true,
        employmentType: true,
        experienceLevel: true,
        salaryMin: true,
        salaryMax: true,
        currency: true,
        description: true,
        skills: true,
      },
      orderBy: { publishedAt: 'desc' },
    })

    return NextResponse.json({ company, jobs })
  } catch (error) {
    console.error('Error fetching career portal:', error)
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    )
  }
}
