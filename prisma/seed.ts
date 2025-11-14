import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create demo company
  const company = await prisma.company.upsert({
    where: { email: 'contact@techcorp.com' },
    update: {},
    create: {
      name: 'TechCorp Solutions',
      email: 'contact@techcorp.com',
      website: 'https://techcorp.example.com',
      description: 'Leading technology solutions provider specializing in AI and cloud services.',
    },
  })

  console.log('✅ Created company:', company.name)

  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@techcorp.com' },
    update: {},
    create: {
      email: 'admin@techcorp.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
      companyId: company.id,
    },
  })

  const recruiter = await prisma.user.upsert({
    where: { email: 'recruiter@techcorp.com' },
    update: {},
    create: {
      email: 'recruiter@techcorp.com',
      name: 'Sarah Johnson',
      password: hashedPassword,
      role: 'RECRUITER',
      companyId: company.id,
    },
  })

  console.log('✅ Created users: Admin & Recruiter')

  // Create demo jobs
  const seniorDevJob = await prisma.job.create({
    data: {
      title: 'Senior Full Stack Developer',
      description: 'We are looking for an experienced Full Stack Developer to join our growing team.',
      department: 'Engineering',
      location: 'San Francisco, CA (Hybrid)',
      employmentType: 'FULL_TIME',
      experienceLevel: 'Senior (5+ years)',
      salaryMin: 120000,
      salaryMax: 180000,
      currency: 'USD',
      skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
      requirements: `• 5+ years of full-stack development experience
• Expert knowledge of React and Node.js
• Strong understanding of database design
• Experience with cloud platforms (AWS/GCP)
• Excellent problem-solving skills`,
      responsibilities: `• Design and develop scalable web applications
• Lead technical discussions and code reviews
• Mentor junior developers
• Collaborate with product and design teams
• Maintain high code quality standards`,
      benefits: `• Competitive salary and equity
• Health, dental, and vision insurance
• 401(k) matching
• Flexible work hours
• Professional development budget`,
      status: 'PUBLISHED',
      openings: 2,
      companyId: company.id,
      createdById: recruiter.id,
      publishedAt: new Date(),
    },
  })

  const productManagerJob = await prisma.job.create({
    data: {
      title: 'Product Manager',
      description: 'Join our product team to help shape the future of our platform.',
      department: 'Product',
      location: 'Remote',
      employmentType: 'FULL_TIME',
      experienceLevel: 'Mid-level (3-5 years)',
      salaryMin: 100000,
      salaryMax: 140000,
      currency: 'USD',
      skills: ['Product Strategy', 'Agile', 'User Research', 'Analytics', 'Roadmapping'],
      requirements: `• 3+ years of product management experience
• Strong analytical and problem-solving skills
• Experience with agile methodologies
• Excellent communication skills
• Track record of successful product launches`,
      responsibilities: `• Define product vision and strategy
• Manage product roadmap and backlog
• Work closely with engineering and design
• Conduct user research and analysis
• Drive product launches and iterations`,
      benefits: `• Competitive compensation
• Remote-first culture
• Learning and development budget
• Health and wellness benefits
• Flexible PTO`,
      status: 'PUBLISHED',
      openings: 1,
      companyId: company.id,
      createdById: recruiter.id,
      publishedAt: new Date(),
    },
  })

  const internJob = await prisma.job.create({
    data: {
      title: 'Software Engineering Intern',
      description: 'Summer internship program for talented computer science students.',
      department: 'Engineering',
      location: 'San Francisco, CA',
      employmentType: 'INTERNSHIP',
      experienceLevel: 'Entry Level',
      salaryMin: 25,
      salaryMax: 35,
      currency: 'USD',
      skills: ['Python', 'JavaScript', 'Git', 'Problem Solving'],
      requirements: `• Currently pursuing a degree in Computer Science or related field
• Strong programming fundamentals
• Passion for technology and learning
• Good communication skills`,
      responsibilities: `• Work on real projects with our engineering team
• Write clean, maintainable code
• Participate in code reviews
• Learn industry best practices
• Present your work to the team`,
      benefits: `• Competitive hourly rate
• Mentorship from senior engineers
• Networking opportunities
• Potential for full-time offer`,
      status: 'PUBLISHED',
      openings: 3,
      companyId: company.id,
      createdById: recruiter.id,
      publishedAt: new Date(),
    },
  })

  console.log('✅ Created jobs:', seniorDevJob.title, productManagerJob.title, internJob.title)

  // Create demo candidates
  const candidates = await Promise.all([
    prisma.candidate.create({
      data: {
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@email.com',
        phone: '+1-555-0101',
        location: 'San Francisco, CA',
        currentTitle: 'Senior Software Engineer',
        currentCompany: 'Tech Startup Inc',
        skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Docker'],
        experience: 6,
        education: 'BS Computer Science - Stanford University',
        summary: 'Passionate full-stack developer with 6 years of experience building scalable web applications.',
        linkedinUrl: 'https://linkedin.com/in/johnsmith',
        source: 'LinkedIn',
        companyId: company.id,
      },
    }),
    prisma.candidate.create({
      data: {
        firstName: 'Emily',
        lastName: 'Chen',
        email: 'emily.chen@email.com',
        phone: '+1-555-0102',
        location: 'New York, NY',
        currentTitle: 'Product Manager',
        currentCompany: 'SaaS Company',
        skills: ['Product Strategy', 'Agile', 'SQL', 'Figma', 'Analytics'],
        experience: 4,
        education: 'MBA - Harvard Business School',
        summary: 'Results-driven product manager with a track record of launching successful products.',
        linkedinUrl: 'https://linkedin.com/in/emilychen',
        source: 'Career Portal',
        companyId: company.id,
      },
    }),
    prisma.candidate.create({
      data: {
        firstName: 'Michael',
        lastName: 'Rodriguez',
        email: 'michael.rodriguez@email.com',
        phone: '+1-555-0103',
        location: 'Austin, TX',
        currentTitle: 'Computer Science Student',
        currentCompany: 'University of Texas',
        skills: ['Python', 'Java', 'C++', 'Machine Learning', 'Git'],
        experience: 0,
        education: 'BS Computer Science - University of Texas (Expected 2025)',
        summary: 'Motivated CS student seeking internship opportunities in software engineering.',
        portfolioUrl: 'https://github.com/mrodriguez',
        source: 'University Career Fair',
        companyId: company.id,
      },
    }),
  ])

  console.log('✅ Created candidates:', candidates.length)

  // Create applications
  const app1 = await prisma.application.create({
    data: {
      candidateId: candidates[0].id,
      jobId: seniorDevJob.id,
      companyId: company.id,
      status: 'INTERVIEW',
      stage: 'Technical Interview',
      rating: 4,
      notes: 'Strong technical background. Good culture fit.',
      coverLetter: 'I am excited about the opportunity to join TechCorp Solutions...',
    },
  })

  const app2 = await prisma.application.create({
    data: {
      candidateId: candidates[1].id,
      jobId: productManagerJob.id,
      companyId: company.id,
      status: 'SCREENING',
      stage: 'Initial Review',
      rating: 5,
      notes: 'Excellent experience. Previous products align well with our needs.',
    },
  })

  const app3 = await prisma.application.create({
    data: {
      candidateId: candidates[2].id,
      jobId: internJob.id,
      companyId: company.id,
      status: 'APPLIED',
      stage: 'Applied',
      notes: 'Strong academic background. Good potential.',
    },
  })

  console.log('✅ Created applications')

  // Create interviews
  const futureDate = new Date()
  futureDate.setDate(futureDate.getDate() + 3)

  await prisma.interview.create({
    data: {
      applicationId: app1.id,
      candidateId: candidates[0].id,
      interviewerId: recruiter.id,
      title: 'Technical Interview - Full Stack Role',
      description: 'System design and coding interview',
      scheduledAt: futureDate,
      duration: 90,
      location: 'https://meet.google.com/xyz-abc-def',
      type: 'TECHNICAL',
      status: 'SCHEDULED',
      companyId: company.id,
    },
  })

  console.log('✅ Created interviews')

  // Create activity logs
  await prisma.activity.createMany({
    data: [
      {
        type: 'application_created',
        description: `${candidates[0].firstName} ${candidates[0].lastName} applied for ${seniorDevJob.title}`,
        applicationId: app1.id,
        userId: recruiter.id,
      },
      {
        type: 'status_changed',
        description: `Application status changed to INTERVIEW`,
        applicationId: app1.id,
        userId: recruiter.id,
      },
      {
        type: 'application_created',
        description: `${candidates[1].firstName} ${candidates[1].lastName} applied for ${productManagerJob.title}`,
        applicationId: app2.id,
        userId: recruiter.id,
      },
    ],
  })

  console.log('✅ Created activity logs')
  console.log('')
  console.log('🎉 Database seeded successfully!')
  console.log('')
  console.log('📝 Demo Credentials:')
  console.log('   Email: admin@techcorp.com')
  console.log('   Password: password123')
  console.log('')
  console.log('   Email: recruiter@techcorp.com')
  console.log('   Password: password123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
