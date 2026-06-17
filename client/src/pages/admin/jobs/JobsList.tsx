import { useState, useEffect } from 'react';
import { api } from '../../../lib/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';

export default function AdminJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setIsLoading(true);
      // Giả sử API admin có route lấy TẤT CẢ jobs (kể cả draft hay bị ẩn). 
      // Do trong code JobController.listJobs đang filter isActive: true, 
      // ta có thể tái sử dụng hoặc tạm dùng /jobs (sẽ không thấy job draft).
      // Ở đây ta gọi /jobs
      const res = await api.get('/jobs');
      if (res.data.success) {
        setJobs(res.data.data.jobs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleModerate = async (jobId: string, status: string) => {
    try {
      await api.patch(`/admin/jobs/${jobId}/moderate`, { status });
      fetchJobs();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi khi duyệt tin');
    }
  };

  if (isLoading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Kiểm duyệt tin tuyển dụng</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tiêu đề</TableHead>
                <TableHead>Công ty</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Duyệt bài</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job._id}>
                  <TableCell className="font-medium text-slate-200">{job.title}</TableCell>
                  <TableCell>{job.companyId?.name || '---'}</TableCell>
                  <TableCell>
                    {job.status === 'published' ? (
                      <span className="text-emerald-400 text-sm">Đã xuất bản</span>
                    ) : job.status === 'draft' ? (
                      <span className="text-slate-400 text-sm">Bản nháp</span>
                    ) : (
                      <span className="text-red-400 text-sm">Đã đóng</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <select 
                      value={job.status} 
                      onChange={(e) => handleModerate(job._id, e.target.value)}
                      className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-md px-2 py-1 outline-none"
                    >
                      <option value="draft">Bản nháp</option>
                      <option value="published">Xuất bản</option>
                      <option value="closed">Đóng (Ẩn)</option>
                    </select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
