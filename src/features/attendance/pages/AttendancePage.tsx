import { useState } from 'react'
import { Search, Calendar, UserCheck, UserX, Clock } from 'lucide-react'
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

interface AttendanceRecord {
  id: string
  studentName: string
  studentId: string
  class: string
  date: string
  status: 'present' | 'absent' | 'late' | 'excused'
  checkInTime?: string
}

const mockAttendance: AttendanceRecord[] = [
  {
    id: '1',
    studentName: 'John Smith',
    studentId: 'STU001',
    class: 'Class 10',
    date: '2026-03-12',
    status: 'present',
    checkInTime: '08:45 AM',
  },
  {
    id: '2',
    studentName: 'Emma Wilson',
    studentId: 'STU002',
    class: 'Class 10',
    date: '2026-03-12',
    status: 'present',
    checkInTime: '08:30 AM',
  },
  {
    id: '3',
    studentName: 'Michael Brown',
    studentId: 'STU003',
    class: 'Class 9',
    date: '2026-03-12',
    status: 'late',
    checkInTime: '09:15 AM',
  },
  {
    id: '4',
    studentName: 'Sarah Davis',
    studentId: 'STU004',
    class: 'Class 11',
    date: '2026-03-12',
    status: 'absent',
  },
  {
    id: '5',
    studentName: 'James Johnson',
    studentId: 'STU005',
    class: 'Class 12',
    date: '2026-03-12',
    status: 'excused',
  },
  {
    id: '6',
    studentName: 'Emily Chen',
    studentId: 'STU006',
    class: 'Class 10',
    date: '2026-03-12',
    status: 'present',
    checkInTime: '08:50 AM',
  },
]

export function AttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [selectedDate, setSelectedDate] = useState<string>('2026-03-12')

  const filteredAttendance = attendance.filter((record) => {
    const matchesSearch =
      record.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.studentId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesClass =
      selectedClass === 'all' || record.class === selectedClass
    return matchesSearch && matchesClass
  })

  const getStatusBadge = (status: AttendanceRecord['status']) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">Present</Badge>
      case 'absent':
        return <Badge variant="destructive">Absent</Badge>
      case 'late':
        return <Badge className="bg-amber-500 hover:bg-amber-600">Late</Badge>
      case 'excused':
        return <Badge variant="secondary">Excused</Badge>
    }
  }

  const updateStatus = (id: string, newStatus: AttendanceRecord['status']) => {
    setAttendance(
      attendance.map((record) =>
        record.id === id ? { ...record, status: newStatus } : record
      )
    )
  }

  const presentCount = attendance.filter((a) => a.status === 'present').length
  const absentCount = attendance.filter((a) => a.status === 'absent').length
  const lateCount = attendance.filter((a) => a.status === 'late').length
  const attendanceRate = Math.round(
    ((presentCount + lateCount) / attendance.length) * 100
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
          <p className="text-muted-foreground">
            Track and manage student attendance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-auto"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendance.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
            <UserCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{presentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <UserX className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{absentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendanceRate}%</div>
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
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Check-in Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAttendance.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-mono text-sm">
                    {record.studentId}
                  </TableCell>
                  <TableCell className="font-medium">
                    {record.studentName}
                  </TableCell>
                  <TableCell>{record.class}</TableCell>
                  <TableCell>{record.checkInTime || '-'}</TableCell>
                  <TableCell>{getStatusBadge(record.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant={record.status === 'present' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => updateStatus(record.id, 'present')}
                      >
                        P
                      </Button>
                      <Button
                        variant={record.status === 'absent' ? 'destructive' : 'outline'}
                        size="sm"
                        onClick={() => updateStatus(record.id, 'absent')}
                      >
                        A
                      </Button>
                      <Button
                        variant={record.status === 'late' ? 'secondary' : 'outline'}
                        size="sm"
                        onClick={() => updateStatus(record.id, 'late')}
                      >
                        L
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
