import React, { useEffect, useState } from 'react';
import { Plus, Save, X } from 'lucide-react';
import { SCENARIO_PRESETS } from '../data/meetingFixture';
import { TaskItem, TaskStatus } from '../types';

interface TaskFormProps {
  editingTask: TaskItem | null;
  onSave: (data: Omit<TaskItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancelEdit: () => void;
}

const STATUS_OPTIONS: TaskStatus[] = [
  'Chưa bắt đầu',
  'Đang thực hiện',
  'Chờ điều kiện',
  'Hoàn thành',
];

export const TaskForm: React.FC<TaskFormProps> = ({
  editingTask,
  onSave,
  onCancelEdit,
}) => {
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [startDate, setStartDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [conditionOrNote, setConditionOrNote] = useState('');
  const [status, setStatus] = useState<TaskStatus>('Chưa bắt đầu');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setAssignee(editingTask.assignee);
      setStartDate(editingTask.startDate);
      setDeadline(editingTask.deadline);
      setConditionOrNote(editingTask.conditionOrNote);
      setStatus(editingTask.status);
      setError('');
    } else {
      resetForm();
    }
  }, [editingTask]);

  function resetForm() {
    setTitle('');
    setAssignee('');
    setStartDate('');
    setDeadline('');
    setConditionOrNote('');
    setStatus('Chưa bắt đầu');
    setError('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Vui lòng nhập tên nhiệm vụ.');
      return;
    }

    onSave({
      title: title.trim(),
      assignee: assignee.trim(),
      startDate: startDate.trim(),
      deadline: deadline.trim(),
      conditionOrNote: conditionOrNote.trim(),
      status,
    });

    if (!editingTask) {
      resetForm();
    }
  }

  function applyPreset(presetId: string) {
    const preset = SCENARIO_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setTitle(preset.task.title);
    setAssignee(preset.task.assignee);
    setStartDate(preset.task.startDate);
    setDeadline(preset.task.deadline);
    setConditionOrNote(preset.task.conditionOrNote);
    setStatus(preset.task.status);
    setError('');
  }

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            {editingTask ? 'Chỉnh sửa công việc' : 'Tự tạo công việc mới'}
          </h2>
          <p className="card-subtitle">
            Người điều phối tự nhập và quản lý danh sách công việc. AI không tự tạo danh sách.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group full">
            <label className="form-label" htmlFor="task-title">
              Tên nhiệm vụ *
            </label>
            <input
              id="task-title"
              className="form-input"
              type="text"
              placeholder="Ví dụ: Thiết kế giao diện trang đăng nhập"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
            />
            {error && <span className="form-error">{error}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-assignee">
              Người phụ trách
            </label>
            <input
              id="task-assignee"
              className="form-input"
              type="text"
              placeholder="Ví dụ: Lan, Minh, Hùng, Nhóm trưởng"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-status">
              Trạng thái
            </label>
            <select
              id="task-status"
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-start">
              Ngày bắt đầu (nếu có)
            </label>
            <input
              id="task-start"
              className="form-input"
              type="text"
              placeholder="Để trống nếu chưa xác định"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-deadline">
              Deadline
            </label>
            <input
              id="task-deadline"
              className="form-input"
              type="text"
              placeholder="Ví dụ: Trước ngày 10/12 hoặc Dự kiến ngày 12/12"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div className="form-group full">
            <label className="form-label" htmlFor="task-note">
              Điều kiện thực hiện / Ghi chú bổ sung
            </label>
            <textarea
              id="task-note"
              className="form-textarea"
              rows={2}
              placeholder="Ví dụ: Sau khi hai phần hoàn thành"
              value={conditionOrNote}
              onChange={(e) => setConditionOrNote(e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingTask ? <Save size={15} /> : <Plus size={15} />}
            {editingTask ? 'Lưu thay đổi' : 'Thêm công việc'}
          </button>
          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              <X size={15} />
              Hủy chỉnh sửa
            </button>
          )}
        </div>
      </form>

      {!editingTask && (
        <div className="preset-bar">
          <span className="preset-label">
            Điền nhanh dữ liệu mẫu để kiểm thử 6 tình huống (người dùng vẫn chủ động bấm Thêm):
          </span>
          <div className="preset-pills">
            {SCENARIO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="preset-pill"
                title={preset.description}
                onClick={() => applyPreset(preset.id)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
