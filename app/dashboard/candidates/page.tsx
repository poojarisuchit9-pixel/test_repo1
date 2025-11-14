'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Mail, Phone, MapPin, Briefcase, FileText } from 'lucide-react'

interface Candidate {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  location: string | null
  currentTitle: string | null
  currentCompany: string | null
  skills: string[]
  experience: number | null
  _count: { applications: number }
}

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchCandidates()
  }, [search])

  const fetchCandidates = async () => {
    try {
      const url = search
        ? `/api/candidates?search=${encodeURIComponent(search)}`
        : '/api/candidates'
      const response = await fetch(url)
      const data = await response.json()
      setCandidates(data)
    } catch (error) {
      console.error('Error fetching candidates:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Candidates</h1>
        <p className="text-muted-foreground">Manage your candidate database</p>
      </div>

      <div className="flex gap-4">
        <Input
          placeholder="Search candidates by name, email, or title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-md"
        />
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading candidates...</p>
        </div>
      ) : candidates.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No candidates found. Candidates will appear here when they apply for jobs.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {candidates.map((candidate) => (
            <Card key={candidate.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">
                      {candidate.firstName} {candidate.lastName}
                    </h3>
                    {candidate.currentTitle && (
                      <p className="text-muted-foreground flex items-center gap-2 mt-1">
                        <Briefcase className="h-4 w-4" />
                        {candidate.currentTitle}
                        {candidate.currentCompany && ` at ${candidate.currentCompany}`}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary">
                      <FileText className="h-3 w-3 mr-1" />
                      {candidate._count.applications} Applications
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={`mailto:${candidate.email}`}
                      className="text-primary hover:underline"
                    >
                      {candidate.email}
                    </a>
                  </div>
                  {candidate.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{candidate.phone}</span>
                    </div>
                  )}
                  {candidate.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{candidate.location}</span>
                    </div>
                  )}
                </div>

                {candidate.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.slice(0, 8).map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                    {candidate.skills.length > 8 && (
                      <Badge variant="outline">+{candidate.skills.length - 8} more</Badge>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
