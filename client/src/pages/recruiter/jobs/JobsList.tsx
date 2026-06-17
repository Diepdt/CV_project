import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../../../lib/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function RecruiterJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<any>(null);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setIsLoading(true);
      // In a real app, we would fetch only the recruiter's jobs or jobs by companyId
      // For now, we fetch all published jobs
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

  const onSubmit = async (data: any) => {
    try {
      // Data transformation (split skills string to array)
      const formattedData = {
        ...data,
        requiredSkills: data.requiredSkills.split(',').map((s: string) => s.trim()),
        preferredSkills: data.preferredSkills ? data.preferredSkills.split(',').map((s: string) => s.trim()) : [],
        salaryRange: {
          min: Number(data.salaryMin),
          max: Number(data.salaryMax),
          currency: data.currency || 'USD'
        }
      };

      if (editingJob) {
        await api.patch(`/jobs/${editingJob._id}`, formattedData);
      } else {
        await api.post('/jobs', formattedData);
      }
      setIsModalOpen(false);
      setEditingJob(null);
      reset();
      fetchJobs();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi khi lưu thông tin.');
    }
  };

  const handleEdit = (job: any) => {
    setEditingJob(job);
    reset({
      title: job.title,
      description: job.description,
      requiredSkills: job.requiredSkills?.join(', '),
      preferredSkills: job.preferredSkills?.join(', '),
      location: job.location,
      experienceLevel: job.experienceLevel,
      employmentType: job.employmentType,
      salaryMin: job.salaryRange?.min,
      salaryMax: job.salaryRange?.max,
      currency: job.salaryRange?.currency,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa tin tuyển dụng này?')) return;
    try {
      await api.delete(`/jobs/${id}`);
      fetchJobs();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi khi xóa.');
    }
  };

  const openCreateModal = () => {
    setEditingJob(null);
    reset({
      title: '',
      description: '',
      requiredSkills: '',
      preferredSkills: '',
      location: '',
      experienceLevel: 'Entry Level',
      employmentType: 'Full-time',
      salaryMin: 0,
      salaryMax: 0,
      currency: 'USD',
    });
    setIsModalOpen(true);
  };

  if (isLoading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-100">Quản lý tin tuyển dụng</h2>
        <Button onClick={openCreateModal}><Plus className="w-4 h-4 mr-2" /> Đăng tin mới</Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tiêu đề</TableHead>
                <TableHead>Địa điểm</TableHead>
                <TableHead>Loại hợp đồng</TableHead>
                <TableHead>Kinh nghiệm</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-400">
                    Chưa có tin tuyển dụng nào.
                  </TableCell>
                </TableRow>
              ) : (
                jobs.map((job) => (
                  <TableRow key={job._id}>
                    <TableCell className="font-medium text-slate-200">{job.title}</TableCell>
                    <TableCell>{job.location}</TableCell>
                    <TableCell>{job.employmentType}</TableCell>
                    <TableCell>{job.experienceLevel}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(job)}>
                        <Edit2 className="w-4 h-4 text-blue-400" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(job._id)}>
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Basic Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>{editingJob ? 'Cập nhật tin tuyển dụng' : 'Tạo tin tuyển dụng mới'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input label="Tiêu đề (*)" {...register('title', { required: true })} />
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Mô tả công việc (*)</label>
                  <textarea 
                    {...register('description', { required: true })}
                    className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 h-24"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Kỹ năng bắt buộc (Cách nhau bằng dấu phẩy)" {...register('requiredSkills')} placeholder="React, Node.js" />
                  <Input label="Kỹ năng ưu tiên" {...register('preferredSkills')} placeholder="TypeScript, AWS" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Địa điểm" {...register('location')} />
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Kinh nghiệm</label>
                    <select {...register('experienceLevel')} className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white">
                      <option value="Internship">Internship</option>
                      <option value="Entry Level">Entry Level</option>
                      <option value="Mid Level">Mid Level</option>
                      <option value="Senior Level">Senior Level</option>
                      <option value="Director">Director</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <Input type="number" label="Lương tối thiểu" {...register('salaryMin')} />
                  <Input type="number" label="Lương tối đa" {...register('salaryMax')} />
                  <Input label="Đơn vị tiền tệ" {...register('currency')} defaultValue="USD" />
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
