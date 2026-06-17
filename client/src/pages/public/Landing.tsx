import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Sparkles, Briefcase, BrainCircuit } from 'lucide-react';

export default function Landing() {
  return (
    <div className="max-w-4xl mx-auto text-center space-y-12 py-12">
      <div className="space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">
          Tuyển dụng Thông minh với AI
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Nền tảng kết nối Ứng viên và Nhà tuyển dụng ứng dụng trí tuệ nhân tạo. 
          Tự động phân tích CV, tính toán độ phù hợp (Matching Score) và gợi ý phỏng vấn thông minh.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link to="/login">
          <Button size="lg" className="w-full sm:w-auto px-8 py-6 text-lg shadow-xl shadow-indigo-500/20">
            Khám phá ngay
          </Button>
        </Link>
        <Link to="/register">
          <Button variant="secondary" size="lg" className="w-full sm:w-auto px-8 py-6 text-lg">
            Đăng ký tài khoản
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-4">
          <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 flex items-center justify-center rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">Smart Matching</h3>
          <p className="text-slate-400">Tính toán độ phù hợp dựa trên kỹ năng, kinh nghiệm và nội dung CV một cách chính xác.</p>
        </div>
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-4">
          <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 flex items-center justify-center rounded-xl">
            <Briefcase className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">Job Management</h3>
          <p className="text-slate-400">Công cụ quản lý tin tuyển dụng và hồ sơ ứng viên chuyên nghiệp dành cho doanh nghiệp.</p>
        </div>
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-4">
          <div className="w-12 h-12 bg-cyan-500/10 text-cyan-400 flex items-center justify-center rounded-xl">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">AI CV Insights</h3>
          <p className="text-slate-400">Gợi ý cách cải thiện CV và tự động tạo danh sách câu hỏi phỏng vấn sát với Job Description.</p>
        </div>
      </div>
    </div>
  );
}
