import { useState, useEffect } from 'react';
import { api } from '../../../lib/axios';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Search, Briefcase, MapPin, DollarSign } from 'lucide-react';

export default function CandidateJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (search = '') => {
    try {
      setIsLoading(true);
      const res = await api.get(`/jobs${search ? `?search=${search}` : ''}`);
      if (res.data.success) {
        setJobs(res.data.data.jobs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs(searchQuery);
  };

  const handleApply = async (jobId: string) => {
    try {
      const res = await api.post('/applications', { jobId });
      if (res.data.success) {
        alert('Ứng tuyển thành công!');
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi khi ứng tuyển');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm công việc theo tên, kỹ năng..."
                className="pl-10"
              />
            </div>
            <Button type="submit">Tìm kiếm</Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {isLoading ? (
          <div className="text-center py-12 text-slate-400">Đang tải việc làm...</div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12 text-slate-400">Không tìm thấy công việc phù hợp.</div>
        ) : (
          jobs.map((job) => (
            <Card key={job._id}>
              <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-100">{job.title}</h3>
                    <p className="text-indigo-400 font-medium">{job.companyId?.name || 'Công ty ẩn danh'}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {job.location}</span>
                    <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" /> {job.experienceLevel}</span>
                    <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4" /> {job.salaryRange?.min} - {job.salaryRange?.max} {job.salaryRange?.currency}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.requiredSkills?.map((skill: string) => (
                      <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex md:flex-col gap-3 shrink-0">
                  <Button onClick={() => handleApply(job._id)}>Ứng tuyển ngay</Button>
                  <Button variant="secondary">Xem chi tiết</Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
