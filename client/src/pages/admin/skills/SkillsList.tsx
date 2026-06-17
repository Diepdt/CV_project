import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../../../lib/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../components/ui/Table';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function AdminSkills() {
  const [skills, setSkills] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<any>(null);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/skills');
      if (res.data.success) {
        setSkills(res.data.data.skills);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: any) => {
    try {
      if (editingSkill) {
        await api.patch(`/skills/${editingSkill._id}`, data);
      } else {
        await api.post('/skills', data);
      }
      setIsModalOpen(false);
      setEditingSkill(null);
      reset();
      fetchSkills();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi khi lưu thông tin.');
    }
  };

  const handleEdit = (skill: any) => {
    setEditingSkill(skill);
    reset({
      name: skill.name,
      category: skill.category,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa kỹ năng này?')) return;
    try {
      await api.delete(`/skills/${id}`);
      fetchSkills();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi khi xóa.');
    }
  };

  const openCreateModal = () => {
    setEditingSkill(null);
    reset({ name: '', category: 'Technical' });
    setIsModalOpen(true);
  };

  if (isLoading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-100">Quản lý Skill Catalog</h2>
        <Button onClick={openCreateModal}><Plus className="w-4 h-4 mr-2" /> Thêm kỹ năng mới</Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tên Kỹ năng</TableHead>
                <TableHead>Phân loại (Category)</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {skills.map((skill) => (
                <TableRow key={skill._id}>
                  <TableCell className="font-medium text-slate-200">{skill.name}</TableCell>
                  <TableCell>
                    <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 text-slate-300">
                      {skill.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(skill)}>
                      <Edit2 className="w-4 h-4 text-blue-400" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(skill._id)}>
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{editingSkill ? 'Cập nhật kỹ năng' : 'Thêm kỹ năng mới'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input label="Tên kỹ năng (*)" {...register('name', { required: true })} placeholder="VD: React, Python..." />
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Phân loại</label>
                  <select {...register('category')} className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white">
                    <option value="Technical">Technical (Kỹ thuật)</option>
                    <option value="Soft Skill">Soft Skill (Kỹ năng mềm)</option>
                    <option value="Language">Language (Ngôn ngữ)</option>
                    <option value="Tool">Tool (Công cụ)</option>
                  </select>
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
