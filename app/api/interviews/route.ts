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

    const interviews = await prisma.interview.findMany({
      where: { companyId: session.user.companyId },
      include: {
        candidate: { select: { firstName: true, lastName: true, email: true } },
        interviewer: { select: { name: true, email: true } },
        application: {
          include: {
            job: { select: { title: true } },
          },
        },
      },
      orderBy: { scheduledAt: 'asc' },
    })

    return NextResponse.json(interviews)
  } catch (error) {
    console.error('Error fetching interviews:', error)
    return NextResponse.json(
      { error: 'Failed to fetch interviews' },
      { status: 500 }
    )
  }
}
