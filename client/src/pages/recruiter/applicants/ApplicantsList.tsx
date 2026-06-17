import { useState, useEffect } from 'react';
import { api } from '../../../lib/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';

export default function RecruiterApplicants() {
  const [applications, setApplications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/applications');
      if (res.data.success) {
        setApplications(res.data.data.applications);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (appId: string, status: string) => {
    try {
      await api.patch(`/applications/${appId}/status`, { status });
      fetchApplications();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi cập nhật trạng thái');
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { color: string; label: string }> = {
      pending: { color: 'bg-amber-500/10 text-amber-500 border-amber-500/20', label: 'Chờ xử lý' },
      reviewed: { color: 'bg-blue-500/10 text-blue-500 border-blue-500/20', label: 'Đã xem' },
      shortlisted: { color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20', label: 'Lọt vào vòng trong' },
      rejected: { color: 'bg-red-500/10 text-red-500 border-red-500/20', label: 'Từ chối' },
      interview_scheduled: { color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', label: 'Đã xếp lịch phỏng vấn' },
      hired: { color: 'bg-green-500/10 text-green-500 border-green-500/20', label: 'Trúng tuyển' },
    };
    const config = statusConfig[status] || { color: 'bg-slate-500/10 text-slate-500', label: status };
    return (
      <span className={`px-2.5 py-1 text-xs font-medium border rounded-full ${config.color}`}>
        {config.label}
      </span>
    );
  };

  if (isLoading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Danh sách ứng viên</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ứng viên</TableHead>
                <TableHead>Vị trí ứng tuyển</TableHead>
                <TableHead>Ngày nộp đơn</TableHead>
                <TableHead>Trạng thái hiện tại</TableHead>
                <TableHead>Điểm Matching</TableHead>
                <TableHead className="text-right">Hành động</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-400">
                    Chưa có ứng viên nào ứng tuyển vào các công việc của bạn.
                  </TableCell>
                </TableRow>
              ) : (
                applications.map((app) => (
                  <TableRow key={app._id}>
                    <TableCell className="font-medium text-slate-200">
                      {app.candidateId?.name || '---'}
                    </TableCell>
                    <TableCell>{app.jobId?.title || '---'}</TableCell>
                    <TableCell>{new Date(app.appliedAt).toLocaleDateString()}</TableCell>
                    <TableCell>{getStatusBadge(app.status)}</TableCell>
                    <TableCell>
                      {app.matchScore ? (
                        <span className="text-emerald-400 font-semibold text-lg">{app.matchScore}%</span>
                      ) : (
                        <span className="text-slate-500 italic">Chưa tính</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <select 
                        value={app.status} 
                        onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                        className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-md px-2 py-1 outline-none"
                      >
                        <option value="pending">Chờ xử lý</option>
                        <option value="reviewed">Đã xem</option>
                        <option value="shortlisted">Lọt vào vòng trong</option>
                        <option value="rejected">Từ chối</option>
                        <option value="hired">Trúng tuyển</option>
                      </select>
                      <Button variant="ghost" size="sm">Xem CV</Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
