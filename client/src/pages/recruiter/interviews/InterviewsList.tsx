import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../../../lib/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';
import { CalendarPlus } from 'lucide-react';

export default function RecruiterInterviews() {
  const [interviews, setInterviews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/interviews/me');
      if (res.data.success) {
        setInterviews(res.data.data.interviews);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/interviews/${id}/status`, { status });
      fetchInterviews();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi cập nhật trạng thái');
    }
  };

  const onSubmitSchedule = async (data: any) => {
    try {
      await api.post('/interviews', data);
      setIsModalOpen(false);
      reset();
      fetchInterviews();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi khi đặt lịch phỏng vấn');
    }
  };

  const getStatusBadge = (status: string) => {
    const config: Record<string, { color: string; label: string }> = {
      pending: { color: 'bg-amber-500/10 text-amber-500', label: 'Chờ xác nhận' },
      accepted: { color: 'bg-emerald-500/10 text-emerald-500', label: 'Đã xác nhận' },
      rescheduled: { color: 'bg-blue-500/10 text-blue-500', label: 'Đã dời lịch' },
      rejected: { color: 'bg-red-500/10 text-red-500', label: 'Đã hủy' },
      completed: { color: 'bg-slate-500/10 text-slate-500', label: 'Đã hoàn thành' },
    };
    const style = config[status] || { color: 'bg-slate-500/10 text-slate-500', label: status };
    return <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${style.color}`}>{style.label}</span>;
  };

  if (isLoading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-100">Lịch phỏng vấn</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <CalendarPlus className="w-4 h-4 mr-2" /> Đặt lịch mới
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ứng viên</TableHead>
                <TableHead>Vị trí</TableHead>
                <TableHead>Thời gian</TableHead>
                <TableHead>Hình thức</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {interviews.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-400">
                    Chưa có lịch phỏng vấn nào.
                  </TableCell>
                </TableRow>
              ) : (
                interviews.map((interview) => (
                  <TableRow key={interview._id}>
                    <TableCell className="font-medium text-slate-200">{interview.candidateId?.name}</TableCell>
                    <TableCell>{interview.jobId?.title}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="text-slate-200">{new Date(interview.scheduledAt).toLocaleDateString()}</div>
                        <div className="text-slate-400">{new Date(interview.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {interview.type === 'online' ? (
                        <a href={interview.link} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">Online Link</a>
                      ) : (
                        <span>{interview.location}</span>
                      )}
                    </TableCell>
                    <TableCell>{getStatusBadge(interview.status)}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <select 
                        value={interview.status} 
                        onChange={(e) => handleUpdateStatus(interview._id, e.target.value)}
                        className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-md px-2 py-1 outline-none"
                      >
                        <option value="pending">Chờ xác nhận</option>
                        <option value="accepted">Xác nhận</option>
                        <option value="completed">Đã hoàn thành</option>
                        <option value="rejected">Hủy bỏ</option>
                      </select>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modal Đặt lịch phỏng vấn */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle>Đặt lịch phỏng vấn mới</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmitSchedule)} className="space-y-4">
                <Input label="Application ID (*)" {...register('applicationId', { required: true })} placeholder="Nhập ID đơn ứng tuyển" />
                <Input type="datetime-local" label="Thời gian phỏng vấn (*)" {...register('scheduledAt', { required: true })} />
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Hình thức</label>
                    <select {...register('type')} className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white">
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                    </select>
                  </div>
                </div>

                <Input label="Địa điểm (Nếu Offline)" {...register('location')} />
                <Input label="Link meeting (Nếu Online)" {...register('link')} />

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Ghi chú thêm</label>
                  <textarea 
                    {...register('notes')}
                    className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 h-20"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                  <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Hủy</Button>
                  <Button type="submit">Lưu lại</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
