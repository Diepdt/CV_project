import { useState, useEffect } from 'react';
import { api } from '../../../lib/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Sparkles, BrainCircuit, FileText } from 'lucide-react';

export default function CandidateAIInsights() {
  const [jobDescription, setJobDescription] = useState('');
  const [cvData, setCvData] = useState<any>(null);
  const [isLoadingCv, setIsLoadingCv] = useState(true);
  
  const [isImproving, setIsImproving] = useState(false);
  const [improvementResult, setImprovementResult] = useState<any>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [interviewQuestions, setInterviewQuestions] = useState<any>(null);

  useEffect(() => {
    fetchCV();
  }, []);

  const fetchCV = async () => {
    try {
      setIsLoadingCv(true);
      const res = await api.get('/candidates/me/cv');
      if (res.data.success && res.data.data?.extractedData) {
        setCvData(res.data.data.extractedData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingCv(false);
    }
  };

  const handleImproveCV = async () => {
    if (!cvData) return alert('Bạn cần cập nhật CV trước khi sử dụng tính năng này.');
    if (!jobDescription.trim()) return alert('Vui lòng dán Job Description vào để AI phân tích.');

    try {
      setIsImproving(true);
      setImprovementResult(null);
      
      const jobRes = await api.post('/ai/analyze-job', { text: jobDescription });
      const parsedJob = jobRes.data.data;

      const res = await api.post('/ai/improve-cv', { cvData, jobData: parsedJob });
      if (res.data.success) {
        setImprovementResult(res.data.data);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra khi phân tích.');
    } finally {
      setIsImproving(false);
    }
  };

  const handleGenerateQuestions = async () => {
    if (!cvData) return alert('Bạn cần cập nhật CV trước khi sử dụng tính năng này.');
    if (!jobDescription.trim()) return alert('Vui lòng dán Job Description vào để AI phân tích.');

    try {
      setIsGenerating(true);
      setInterviewQuestions(null);
      
      const jobRes = await api.post('/ai/analyze-job', { text: jobDescription });
      const parsedJob = jobRes.data.data;

      const res = await api.post('/ai/generate-interview-questions', { cvData, jobData: parsedJob });
      if (res.data.success) {
        setInterviewQuestions(res.data.data);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra khi tạo câu hỏi.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              AI Assistant - Phân tích & Gợi ý
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
              <FileText className="w-6 h-6 text-slate-400" />
              <div>
                <p className="text-sm font-medium">Hồ sơ CV của bạn</p>
                <p className="text-xs text-slate-500">
                  {isLoadingCv ? 'Đang tải...' : cvData ? 'Đã sẵn sàng để AI phân tích' : 'Chưa có dữ liệu CV'}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Job Description (JD)</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Dán nội dung tin tuyển dụng (Job Description) vào đây..."
                className="w-full h-32 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <div className="flex gap-4">
              <Button onClick={handleImproveCV} isLoading={isImproving} className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                <Sparkles className="w-4 h-4 mr-2" /> Gợi ý sửa CV
              </Button>
              <Button onClick={handleGenerateQuestions} isLoading={isGenerating} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                <BrainCircuit className="w-4 h-4 mr-2" /> Tạo câu hỏi phỏng vấn
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Sections */}
        {improvementResult && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-indigo-400">Gợi ý cải thiện CV</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {improvementResult.rewrites && improvementResult.rewrites.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-2">Nội dung nên viết lại:</h4>
                  <ul className="list-disc list-inside space-y-1 text-slate-400 text-sm">
                    {improvementResult.rewrites.map((i: string, idx: number) => <li key={idx}>{i}</li>)}
                  </ul>
                </div>
              )}
              {improvementResult.missingSkillsToLearn && improvementResult.missingSkillsToLearn.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-2">Kỹ năng cần bổ sung:</h4>
                  <div className="flex flex-wrap gap-2">
                    {improvementResult.missingSkillsToLearn.map((i: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded-md">{i}</span>
                    ))}
                  </div>
                </div>
              )}
              {improvementResult.keywordsToOptimize && improvementResult.keywordsToOptimize.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-2">Từ khóa (Keywords) nên thêm vào CV:</h4>
                  <div className="flex flex-wrap gap-2">
                    {improvementResult.keywordsToOptimize.map((i: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded-md">{i}</span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {interviewQuestions && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-emerald-400">Câu hỏi phỏng vấn Mock Interview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {['technical', 'behavioral', 'scenario', 'followUp'].map((type) => {
                if (!interviewQuestions[type] || interviewQuestions[type].length === 0) return null;
                return (
                  <div key={type}>
                    <h4 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">{type} Questions</h4>
                    <div className="space-y-4">
                      {interviewQuestions[type].map((q: any, idx: number) => (
                        <div key={idx} className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                          <p className="font-medium text-slate-200 mb-2">Q: {q.question}</p>
                          <p className="text-sm text-slate-500">Gợi ý trả lời: {q.hint}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
