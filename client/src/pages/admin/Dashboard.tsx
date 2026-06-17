import { useState, useEffect } from 'react';
import { api } from '../../lib/axios';
import { Card, CardContent } from '../../components/ui/Card';
import { Users, Briefcase, FileText, CalendarCheck, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      if (res.data.success) {
        setStats(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div>Đang tải...</div>;
  if (!stats) return <div>Không thể tải thống kê.</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Thống kê tổng quan</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-4 bg-indigo-500/10 text-indigo-400 rounded-2xl">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Tổng Người dùng</p>
              <h3 className="text-3xl font-bold text-slate-100">{stats.users}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl">
              <Briefcase className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Tin tuyển dụng</p>
              <h3 className="text-3xl font-bold text-slate-100">{stats.jobs}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-4 bg-blue-500/10 text-blue-400 rounded-2xl">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Lượt ứng tuyển</p>
              <h3 className="text-3xl font-bold text-slate-100">{stats.applications}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-4 bg-purple-500/10 text-purple-400 rounded-2xl">
              <CalendarCheck className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Lịch phỏng vấn</p>
              <h3 className="text-3xl font-bold text-slate-100">{stats.interviews}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Logs or Activity could go here */}
      <Card className="mt-8 border-slate-800">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4 text-slate-300 font-semibold">
            <Activity className="w-5 h-5 text-indigo-400" />
            Hoạt động gần đây
          </div>
          <p className="text-sm text-slate-500 italic">Tính năng đang được phát triển...</p>
        </CardContent>
      </Card>
    </div>
  );
}
