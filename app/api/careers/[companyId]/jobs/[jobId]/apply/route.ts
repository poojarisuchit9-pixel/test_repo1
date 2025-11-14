import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: Request,
  { params }: { params: { companyId: string; jobId: string } }
) {
  try {
    const body = await request.json()

    // Check if job exists and is published
    const job = await prisma.job.findUnique({
      where: {
        id: params.jobId,
        companyId: params.companyId,
        status: 'PUBLISHED',
      },
    })

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 })
    }

    // Create or find candidate
    let candidate = await prisma.candidate.findUnique({
      where: {
        email_companyId: {
          email: body.email,
          companyId: params.companyId,
        },
      },
    })

    if (!candidate) {
      candidate = await prisma.candidate.create({
        data: {
          firstName: body.firstName,
          lastName: body.lastName,
          email: body.email,
          phone: body.phone || null,
          location: body.location || null,
          currentTitle: body.currentTitle || null,
          currentCompany: body.currentCompany || null,
          linkedinUrl: body.linkedinUrl || null,
          portfolioUrl: body.portfolioUrl || null,
          skills: body.skills || [],
          summary: body.summary || null,
          source: 'Career Portal',
          companyId: params.companyId,
        },
      })
    }

    // Check if application already exists
    const existingApplication = await prisma.application.findUnique({
      where: {
        candidateId_jobId: {
          candidateId: candidate.id,
          jobId: params.jobId,
        },
      },
    })

    if (existingApplication) {
      return NextResponse.json(
        { error: 'You have already applied for this position' },
        { status: 400 }
      )
    }

    // Create application
    const application = await prisma.application.create({
      data: {
        candidateId: candidate.id,
        jobId: params.jobId,
        companyId: params.companyId,
        status: 'APPLIED',
        stage: 'Applied',
        coverLetter: body.coverLetter || null,
      },
    })

    // Create activity log
    await prisma.activity.create({
      data: {
        type: 'application_created',
        description: `${candidate.firstName} ${candidate.lastName} applied for ${job.title}`,
        applicationId: application.id,
      },
    })

    return NextResponse.json(
      { success: true, applicationId: application.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error submitting application:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
}
