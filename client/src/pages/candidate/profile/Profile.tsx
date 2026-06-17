import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '../../../lib/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Vui lòng nhập họ tên'),
  headline: z.string().optional(),
  location: z.string().optional(),
  phone: z.string().optional(),
  targetRole: z.string().optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function CandidateProfile() {
  const [isLoading, setIsLoading] = useState(true);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [cvMetadata, setCvMetadata] = useState<any>(null);
  const [message, setMessage] = useState('');

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    fetchProfile();
    fetchCV();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/candidates/me');
      if (res.data.success) {
        reset(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCV = async () => {
    try {
      const res = await api.get('/candidates/me/cv');
      if (res.data.success && res.data.data) {
        setCvMetadata(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmitProfile = async (data: ProfileForm) => {
    try {
      setMessage('');
      const res = await api.patch('/candidates/me', data);
      if (res.data.success) {
        setMessage('Cập nhật thông tin thành công!');
      }
    } catch (err) {
      setMessage('Lỗi khi cập nhật thông tin.');
    }
  };

  const handleUploadCV = async () => {
    if (!cvFile) return;
    try {
      setIsUploading(true);
      setMessage('');
      const formData = new FormData();
      formData.append('file', cvFile);

      const res = await api.post('/candidates/me/cv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setMessage('Upload CV thành công!');
        setCvMetadata(res.data.data);
        setCvFile(null);
      }
    } catch (err) {
      setMessage('Lỗi khi upload CV. Vui lòng thử lại.');
    } finally {
      setIsUploading(false);
    }
  };

  if (isLoading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {message && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin cá nhân</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-4">
                <Input label="Họ và tên" {...register('fullName')} error={errors.fullName?.message} />
                <Input label="Tiêu đề chuyên môn (Headline)" {...register('headline')} placeholder="VD: Senior Frontend Developer" />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Số điện thoại" {...register('phone')} />
                  <Input label="Địa chỉ" {...register('location')} />
                </div>
                <Input label="Vị trí mong muốn" {...register('targetRole')} />
                
                <Button type="submit" isLoading={isSubmitting} className="w-full">
                  Lưu thay đổi
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quản lý CV</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cvMetadata && (
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center gap-3">
                  <FileText className="w-8 h-8 text-indigo-400" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">{cvMetadata.fileName}</p>
                    <p className="text-xs text-slate-500">Cập nhật lúc: {new Date(cvMetadata.uploadedAt).toLocaleDateString()}</p>
                  </div>
                </div>
              )}

              <div className="border-2 border-dashed border-slate-700 rounded-xl p-6 text-center">
                <input
                  type="file"
                  id="cv-upload"
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                />
                <label htmlFor="cv-upload" className="cursor-pointer flex flex-col items-center gap-2">
                  <Upload className="w-8 h-8 text-slate-400" />
                  <span className="text-sm font-medium text-slate-300">
                    {cvFile ? cvFile.name : 'Chọn file CV mới (PDF, DOCX)'}
                  </span>
                </label>
              </div>
              
              {cvFile && (
                <Button 
                  onClick={handleUploadCV} 
                  isLoading={isUploading}
                  variant="secondary"
                  className="w-full"
                >
                  Xác nhận tải lên
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
