import React from 'react';
import { Calendar, Edit2, Trash2, User } from 'lucide-react';
import { AIFinding, TaskItem } from '../types';

interface TaskListProps {
  tasks: TaskItem[];
  findings: AIFinding[];
  onEdit: (task: TaskItem) => void;
  onDelete: (taskId: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  findings,
  onEdit,
  onDelete,
}) => {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Danh sách công việc ({tasks.length})</h2>
          <p className="card-subtitle">
            Dữ liệu do bạn tạo và kiểm soát hoàn toàn.
          </p>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          Chưa có công việc nào. Hãy tham khảo Meeting Notes và tự nhập công việc ở form phía trên.
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => {
            const taskFindings = findings.filter(
              (f) => f.taskId === task.id && f.resolution === 'pending' && f.verdict !== 'Có căn cứ'
            );
            return (
              <div key={task.id} className="task-item">
                <div className="task-item-header">
                  <div>
                    <h3 className="task-title">{task.title}</h3>
                    <div className="task-meta">
                      <span>
                        <User size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                        {task.assignee || <em>Chưa gán</em>}
                      </span>
                      <span>
                        <Calendar size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                        Bắt đầu: {task.startDate || <em>Trống</em>}
                      </span>
                      <span>
                        Deadline: {task.deadline || <em>Trống</em>}
                      </span>
                      <span className="status-badge">{task.status}</span>
                      {taskFindings.length > 0 && (
                        <span className="verdict-badge verdict-unclear">
                          {taskFindings.length} cảnh báo chưa xử lý
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="task-actions">
                    <button
                      type="button"
                      className="btn btn-ghost"
                      title="Chỉnh sửa công việc"
                      onClick={() => onEdit(task)}
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      title="Xóa công việc"
                      onClick={() => onDelete(task.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                {task.conditionOrNote && (
                  <div className="task-note">
                    <strong>Điều kiện / Ghi chú:</strong> {task.conditionOrNote}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
