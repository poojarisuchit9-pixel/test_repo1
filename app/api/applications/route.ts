import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const jobId = searchParams.get('jobId')

    const where: any = { companyId: session.user.companyId }

    if (status && status !== 'all') {
      where.status = status.toUpperCase()
    }

    if (jobId) {
      where.jobId = jobId
    }

    const applications = await prisma.application.findMany({
      where,
      include: {
        candidate: true,
        job: { select: { title: true, department: true } },
      },
      orderBy: { appliedAt: 'desc' },
    })

    return NextResponse.json(applications)
  } catch (error) {
    console.error('Error fetching applications:', error)
    return NextResponse.json(
      { error: 'Failed to fetch applications' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const application = await prisma.application.create({
      data: {
        ...body,
        companyId: session.user.companyId,
      },
      include: {
        candidate: true,
        job: true,
      },
    })

    // Create activity log
    await prisma.activity.create({
      data: {
        type: 'application_created',
        description: `${application.candidate.firstName} ${application.candidate.lastName} applied for ${application.job.title}`,
        applicationId: application.id,
      },
    })

    return NextResponse.json(application, { status: 201 })
  } catch (error) {
    console.error('Error creating application:', error)
    return NextResponse.json(
      { error: 'Failed to create application' },
      { status: 500 }
    )
  }
}
