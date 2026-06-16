import { useState, useEffect } from 'react';
import { 
  FileText, 
  Briefcase, 
  Cpu, 
  CheckCircle, 
  XCircle, 
  Upload, 
  Sparkles, 
  Layers 
} from 'lucide-react';
import axios from 'axios';

interface ApiStatus {
  success: boolean;
  message: string;
  timestamp: string;
  env: string;
}

function App() {
  const [status, setStatus] = useState<ApiStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // For Demo Interaction
  const [selectedCV, setSelectedCV] = useState<string>('Nguyen_Van_A_CV.pdf');
  const [selectedJob, setSelectedJob] = useState<string>('Senior NodeJS Developer');
  const [matchScore, setMatchScore] = useState<number>(85);
  const [isMatching, setIsMatching] = useState<boolean>(false);

  useEffect(() => {
    // Check API connectivity
    const checkStatus = async () => {
      try {
        setLoading(true);
        // Using proxy /api configured in vite.config.ts
        const response = await axios.get('/api/status');
        setStatus(response.data);
        setError(null);
      } catch (err: any) {
        console.error('API Status Error:', err);
        setError('Không thể kết nối đến backend server. Hãy chắc chắn server đang chạy.');
      } finally {
        setLoading(false);
      }
    };

    checkStatus();
  }, []);

  const handleRunMatch = () => {
    setIsMatching(true);
    setTimeout(() => {
      setIsMatching(false);
      // Generate some slightly random score for demo
      setMatchScore(Math.floor(Math.random() * 20) + 75);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -z-10"></div>

      {/* Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">RecruitAI</span>
              <span className="text-xs block text-slate-500 font-medium">Monorepo Boilerplate v1.0</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* API Status Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold">
              <span className="text-slate-400">Trạng thái API:</span>
              {loading ? (
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
              ) : error ? (
                <div className="flex items-center gap-1 text-red-400">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  <span>Mất kết nối</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Hoạt động</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 flex flex-col gap-10">
        
        {/* Hero Banner */}
        <section className="text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-8 py-4 border-b border-slate-900 pb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Nền Tảng AI Tuyển Dụng & Sàng Lọc CV
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4 leading-tight">
              Hệ thống hỗ trợ tuyển dụng <br />
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                và matching CV bằng AI
              </span>
            </h1>
            <p className="text-slate-400 text-lg">
              Cơ sở hạ tầng Monorepo hoàn chỉnh sử dụng pnpm, Express, TypeScript, MongoDB, React và TailwindCSS v4. Sẵn sàng kết nối RAG Pipeline và Mô hình Ngôn ngữ lớn (LLM).
            </p>
          </div>
          
          <div className="flex flex-col gap-3 min-w-[280px] bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl backdrop-blur-sm">
            <span className="text-slate-400 text-xs uppercase font-bold tracking-wider">Thông tin môi trường</span>
            <div className="flex justify-between text-sm py-1 border-b border-slate-800">
              <span className="text-slate-500">Backend:</span>
              <span className="font-semibold text-slate-300">Node.js + Express</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b border-slate-800">
              <span className="text-slate-500">Frontend:</span>
              <span className="font-semibold text-slate-300">React + Vite</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b border-slate-800">
              <span className="text-slate-500">Styling:</span>
              <span className="font-semibold text-indigo-400">TailwindCSS v4.0</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span className="text-slate-500">Database:</span>
              <span className="font-semibold text-emerald-400">MongoDB + Mongoose</span>
            </div>
          </div>
        </section>

        {/* Connection Notice / Warning if Backend is down */}
        {error && (
          <div className="p-4 bg-red-950/40 border border-red-900/50 rounded-xl flex items-start gap-3 text-red-200 text-sm">
            <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Lưu ý kết nối:</p>
              <p className="text-red-300/95">{error}</p>
              <code className="block mt-2 bg-red-950/80 p-2 rounded border border-red-800/40 text-xs">
                Chạy lệnh "pnpm dev" tại thư mục root để khởi động cả 2 server cùng lúc.
              </code>
            </div>
          </div>
        )}

        {!error && status && (
          <div className="p-4 bg-emerald-950/25 border border-emerald-900/40 rounded-xl flex items-center gap-3 text-emerald-200 text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
            <div>
              Kết nối thành công tới API server tại <span className="font-mono underline">/api/status</span>. Thời gian phản hồi từ server: <span className="font-semibold">{new Date(status.timestamp).toLocaleTimeString()}</span>. Môi trường: <span className="font-semibold uppercase text-indigo-400">{status.env}</span>
            </div>
          </div>
        )}

        {/* Skeleton Modules Demo Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: CV Upload (Client Side Demo) */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 flex flex-col gap-5 hover:border-slate-800 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-500/10 rounded-xl">
                <FileText className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Quản lý & Tải CV</h3>
                <p className="text-xs text-slate-500">Xử lý parsing text và trích xuất kỹ năng</p>
              </div>
            </div>
            
            <div className="border-2 border-dashed border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center text-center gap-3 hover:border-slate-700 transition-colors cursor-pointer bg-slate-950/20">
              <Upload className="w-8 h-8 text-slate-500" />
              <div className="text-sm">
                <p className="font-semibold text-slate-300">Tải lên file CV mới</p>
                <p className="text-xs text-slate-500 mt-1">Hỗ trợ PDF, DOCX tối đa 5MB</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Danh sách CV hiện có</span>
              <div 
                onClick={() => setSelectedCV('Nguyen_Van_A_CV.pdf')}
                className={`flex items-center justify-between p-3 rounded-lg border text-sm cursor-pointer transition-all ${selectedCV === 'Nguyen_Van_A_CV.pdf' ? 'bg-blue-500/10 border-blue-500/30 text-blue-200' : 'bg-slate-950/30 border-slate-800/50 text-slate-400 hover:bg-slate-900/30'}`}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span className="font-medium">Nguyen_Van_A_CV.pdf</span>
                </div>
                <span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400">Frontend</span>
              </div>
              <div 
                onClick={() => setSelectedCV('Tran_Thi_B_CV.pdf')}
                className={`flex items-center justify-between p-3 rounded-lg border text-sm cursor-pointer transition-all ${selectedCV === 'Tran_Thi_B_CV.pdf' ? 'bg-blue-500/10 border-blue-500/30 text-blue-200' : 'bg-slate-950/30 border-slate-800/50 text-slate-400 hover:bg-slate-900/30'}`}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span className="font-medium">Tran_Thi_B_CV.pdf</span>
                </div>
                <span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400">Backend</span>
              </div>
            </div>
          </div>

          {/* Card 2: Job Openings (Client Side Demo) */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 flex flex-col gap-5 hover:border-slate-800 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 rounded-xl">
                <Briefcase className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Tin Tuyển Dụng</h3>
                <p className="text-xs text-slate-500">Quản lý tin tuyển dụng và yêu cầu kỹ năng</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 flex-1 justify-center">
              <div 
                onClick={() => setSelectedJob('Senior NodeJS Developer')}
                className={`p-4 rounded-xl border text-sm cursor-pointer transition-all flex flex-col gap-1.5 ${selectedJob === 'Senior NodeJS Developer' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-slate-950/30 border-slate-800/50 text-slate-400 hover:bg-slate-900/30'}`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-200">Senior NodeJS Developer</span>
                  <span className="text-xs text-emerald-400 font-semibold">25-35M</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1">Yêu cầu: Express, TypeScript, MongoDB, Redis, Docker</p>
              </div>

              <div 
                onClick={() => setSelectedJob('React Developer (Fresher/Junior)')}
                className={`p-4 rounded-xl border text-sm cursor-pointer transition-all flex flex-col gap-1.5 ${selectedJob === 'React Developer (Fresher/Junior)' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-slate-950/30 border-slate-800/50 text-slate-400 hover:bg-slate-900/30'}`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-200">React Developer (Fresher/Junior)</span>
                  <span className="text-xs text-emerald-400 font-semibold">10-18M</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1">Yêu cầu: ReactJS, TailwindCSS, State Management, Git</p>
              </div>
            </div>

            <button className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-medium text-sm hover:bg-slate-800 transition-colors">
              + Thêm tin tuyển dụng
            </button>
          </div>

          {/* Card 3: AI Matching Results */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 flex flex-col gap-5 hover:border-slate-800 transition-colors lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-500/10 rounded-xl">
                <Sparkles className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">AI Matching Engine</h3>
                <p className="text-xs text-slate-500">Đối sánh tự động độ tương thích CV và Job</p>
              </div>
            </div>

            <div className="bg-slate-950/50 border border-slate-900 rounded-xl p-4 flex-1 flex flex-col items-center justify-center text-center gap-4">
              <div className="relative flex items-center justify-center">
                {/* Spinner or score display */}
                <div className={`w-24 h-24 rounded-full border-4 border-slate-800 flex flex-col items-center justify-center ${isMatching ? 'border-t-indigo-500 animate-spin' : ''}`}>
                  {!isMatching && (
                    <>
                      <span className="text-2xl font-black text-indigo-400">{matchScore}%</span>
                      <span className="text-[10px] text-slate-500 font-medium">Tương thích</span>
                    </>
                  )}
                </div>
              </div>

              <div className="text-sm">
                <p className="text-slate-400 text-xs">Phân tích CV đang chọn:</p>
                <p className="font-semibold text-slate-200 text-sm mt-1">{selectedCV}</p>
                <p className="text-slate-500 text-xs mt-1">Khớp với Job: <span className="text-slate-300 font-medium">{selectedJob}</span></p>
              </div>
            </div>

            <button 
              onClick={handleRunMatch}
              disabled={isMatching}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/15 hover:shadow-indigo-600/30 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
            >
              <Cpu className="w-4 h-4" />
              {isMatching ? 'Đang phân tích...' : 'Bắt đầu so khớp AI'}
            </button>
          </div>

        </section>

        {/* Monorepo Architecture Overview */}
        <section className="bg-slate-900/10 border border-slate-900 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            Sơ đồ cấu trúc Monorepo hiện tại
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-400">
            <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/40">
              <h4 className="font-semibold text-white mb-2 text-blue-400">1. Root Project</h4>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-400">
                <li><code className="text-slate-300">pnpm-workspace.yaml</code>: Định nghĩa workspaces</li>
                <li><code className="text-slate-300">package.json</code>: Chạy DEV song song</li>
                <li><code className="text-slate-300">README.md</code>: Hướng dẫn chạy & cài đặt</li>
              </ul>
            </div>
            <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/40">
              <h4 className="font-semibold text-white mb-2 text-emerald-400">2. /server (Backend)</h4>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-400">
                <li><code className="text-slate-300">src/index.ts</code> & <code className="text-slate-300">app.ts</code>: Express REST API</li>
                <li><code className="text-slate-300">src/models/</code>: User, CV, Job Mongoose schema</li>
                <li><code className="text-slate-300">src/services/ai.service.ts</code>: Kết nối OpenAI/Gemini</li>
              </ul>
            </div>
            <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/40">
              <h4 className="font-semibold text-white mb-2 text-indigo-400">3. /client (Frontend)</h4>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-400">
                <li><code className="text-slate-300">vite.config.ts</code>: Proxy API, HMR nhanh</li>
                <li><code className="text-slate-300">src/App.tsx</code>: Giao diện Dashboards tích hợp API</li>
                <li><code className="text-slate-300">src/index.css</code>: Cấu hình TailwindCSS v4</li>
              </ul>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-600">
        <p>© 2026 AI-Powered Recruitment Support and CV Matching System. Built for academic/graduation project.</p>
      </footer>
    </div>
  );
}

export default App;
