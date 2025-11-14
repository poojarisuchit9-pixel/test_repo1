import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: { companyId: string; jobId: string } }
) {
  try {
    const job = await prisma.job.findUnique({
      where: {
        id: params.jobId,
        companyId: params.companyId,
        status: 'PUBLISHED',
      },
      include: {
        company: { select: { id: true, name: true } },
      },
    })

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 })
    }

    return NextResponse.json(job)
  } catch (error) {
    console.error('Error fetching job:', error)
    return NextResponse.json({ error: 'Failed to fetch job' }, { status: 500 })
  }
}
