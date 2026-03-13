import { useState } from 'react'
import { Search, Download, TrendingUp, TrendingDown, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface StudentGrade {
  id: string
  studentName: string
  studentId: string
  class: string
  subject: string
  examName: string
  marks: number
  totalMarks: number
  grade: string
  percentage: number
}

const mockGrades: StudentGrade[] = [
  {
    id: '1',
    studentName: 'John Smith',
    studentId: 'STU001',
    class: 'Class 10',
    subject: 'Mathematics',
    examName: 'Mid-Term',
    marks: 85,
    totalMarks: 100,
    grade: 'A',
    percentage: 85,
  },
  {
    id: '2',
    studentName: 'Emma Wilson',
    studentId: 'STU002',
    class: 'Class 10',
    subject: 'Science',
    examName: 'Mid-Term',
    marks: 92,
    totalMarks: 100,
    grade: 'A+',
    percentage: 92,
  },
  {
    id: '3',
    studentName: 'Michael Brown',
    studentId: 'STU003',
    class: 'Class 9',
    subject: 'English',
    examName: 'Final',
    marks: 78,
    totalMarks: 100,
    grade: 'B+',
    percentage: 78,
  },
  {
    id: '4',
    studentName: 'Sarah Davis',
    studentId: 'STU004',
    class: 'Class 11',
    subject: 'History',
    examName: 'Mid-Term',
    marks: 65,
    totalMarks: 100,
    grade: 'C',
    percentage: 65,
  },
  {
    id: '5',
    studentName: 'James Johnson',
    studentId: 'STU005',
    class: 'Class 12',
    subject: 'Physics',
    examName: 'Final',
    marks: 88,
    totalMarks: 100,
    grade: 'A',
    percentage: 88,
  },
]

export function GradesPage() {
  const [grades] = useState<StudentGrade[]>(mockGrades)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [selectedSubject, setSelectedSubject] = useState<string>('all')

  const filteredGrades = grades.filter((grade) => {
    const matchesSearch =
      grade.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      grade.studentId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesClass =
      selectedClass === 'all' || grade.class === selectedClass
    const matchesSubject =
      selectedSubject === 'all' || grade.subject === selectedSubject
    return matchesSearch && matchesClass && matchesSubject
  })

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">{grade}</Badge>
      case 'B+':
      case 'B':
        return <Badge className="bg-blue-500 hover:bg-blue-600">{grade}</Badge>
      case 'C+':
      case 'C':
        return <Badge className="bg-amber-500 hover:bg-amber-600">{grade}</Badge>
      default:
        return <Badge variant="destructive">{grade}</Badge>
    }
  }

  const averagePercentage = Math.round(
    grades.reduce((sum, g) => sum + g.percentage, 0) / grades.length
  )
  const topPerformers = grades.filter((g) => g.percentage >= 90).length
  const needsImprovement = grades.filter((g) => g.percentage < 60).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Grades</h1>
          <p className="text-muted-foreground">
            View and manage student grades
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Records</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{grades.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averagePercentage}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
            <Award className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{topPerformers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Needs Improvement</CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{needsImprovement}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or ID..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="Class 9">Class 9</SelectItem>
                  <SelectItem value="Class 10">Class 10</SelectItem>
                  <SelectItem value="Class 11">Class 11</SelectItem>
                  <SelectItem value="Class 12">Class 12</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Science">Science</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="History">History</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Exam</TableHead>
                <TableHead>Marks</TableHead>
                <TableHead>Percentage</TableHead>
                <TableHead>Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGrades.map((grade) => (
                <TableRow key={grade.id}>
                  <TableCell className="font-mono text-sm">
                    {grade.studentId}
                  </TableCell>
                  <TableCell className="font-medium">
                    {grade.studentName}
                  </TableCell>
                  <TableCell>{grade.class}</TableCell>
                  <TableCell>{grade.subject}</TableCell>
                  <TableCell>{grade.examName}</TableCell>
                  <TableCell>
                    {grade.marks}/{grade.totalMarks}
                  </TableCell>
                  <TableCell>{grade.percentage}%</TableCell>
                  <TableCell>{getGradeBadge(grade.grade)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
