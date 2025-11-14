import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const application = await prisma.application.update({
      where: {
        id: params.id,
        companyId: session.user.companyId,
      },
      data: body,
      include: {
        candidate: true,
        job: true,
      },
    })

    // Create activity log if status changed
    if (body.status) {
      await prisma.activity.create({
        data: {
          type: 'status_changed',
          description: `Application status changed to ${body.status}`,
          applicationId: application.id,
          userId: session.user.id,
        },
      })
    }

    return NextResponse.json(application)
  } catch (error) {
    console.error('Error updating application:', error)
    return NextResponse.json(
      { error: 'Failed to update application' },
      { status: 500 }
    )
  }
}
