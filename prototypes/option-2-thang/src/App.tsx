import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { AICheckerPanel } from './components/AICheckerPanel';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { MEETING_NOTES_FIXTURE, MEETING_TITLE } from './data/meetingFixture';
import { AIFinding, FeedbackRating, TaskItem } from './types';
import { runSimulatedAICheck } from './utils/aiChecker';

const STORAGE_KEY = 'banbiu_option2_tasks_v1';

export default function App() {
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TaskItem[]) : [];
    } catch {
      return [];
    }
  });

  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [findings, setFindings] = useState<AIFinding[]>([]);
  const [hasChecked, setHasChecked] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage quota errors
    }
  }, [tasks]);

  function handleSaveTask(data: Omit<TaskItem, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString();
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id ? { ...t, ...data, updatedAt: now } : t
        )
      );
      setEditingTask(null);
    } else {
      const newTask: TaskItem = {
        ...data,
        id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: now,
        updatedAt: now,
      };
      setTasks((prev) => [...prev, newTask]);
    }
  }

  function handleDeleteTask(taskId: string) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    setFindings((prev) => prev.filter((f) => f.taskId !== taskId));
    if (editingTask?.id === taskId) {
      setEditingTask(null);
    }
  }

  function handleRunCheck() {
    if (tasks.length === 0) return;
    setIsChecking(true);
    setTimeout(() => {
      const results = runSimulatedAICheck(tasks);
      setFindings(results);
      setHasChecked(true);
      setIsChecking(false);
    }, 350);
  }

  function handleEditFromFinding(taskId: string) {
    const found = tasks.find((t) => t.id === taskId);
    if (found) {
      setEditingTask(found);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleResolveFinding(findingId: string) {
    setFindings((prev) =>
      prev.map((f) => (f.id === findingId ? { ...f, resolution: 'resolved' } : f))
    );
  }

  function handleIgnoreFinding(findingId: string) {
    setFindings((prev) =>
      prev.map((f) => (f.id === findingId ? { ...f, resolution: 'ignored' } : f))
    );
  }

  function handleApplySuggestion(finding: AIFinding) {
    if (!finding.suggestedPatch) return;
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((t) =>
        t.id === finding.taskId
          ? { ...t, ...finding.suggestedPatch, updatedAt: now }
          : t
      )
    );
    setFindings((prev) =>
      prev.map((f) => (f.id === finding.id ? { ...f, resolution: 'resolved' } : f))
    );
  }

  function handleFeedback(
    findingId: string,
    rating: FeedbackRating,
    comment?: string
  ) {
    setFindings((prev) =>
      prev.map((f) =>
        f.id === findingId
          ? { ...f, feedbackRating: rating, feedbackComment: comment }
          : f
      )
    );
  }

  const activeWarningsCount = findings.filter(
    (f) => f.verdict !== 'Có căn cứ' && f.resolution === 'pending'
  ).length;

  let overallStatus = 'Chưa có công việc';
  if (tasks.length > 0 && !hasChecked) {
    overallStatus = 'Chưa kiểm tra AI';
  } else if (hasChecked && activeWarningsCount > 0) {
    overallStatus = `Cần xem xét (${activeWarningsCount} cảnh báo)`;
  } else if (hasChecked && activeWarningsCount === 0) {
    overallStatus = 'Đã rà soát';
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-top">
          <div>
            <div className="brand-row">
              <span className="brand-logo">B</span>
              <span className="brand-name">BanBiu</span>
              <span className="option-badge">
                Option 2 – User-led + AI hỗ trợ kiểm tra
              </span>
            </div>
            <h1 className="meeting-title">Cuộc họp: {MEETING_TITLE}</h1>
            <p className="meeting-desc">
              Người điều phối tự tạo và quản lý danh sách công việc sau cuộc họp. AI chỉ kiểm tra khi được yêu cầu và không tự ý thay đổi dữ liệu.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Công việc đã tạo</div>
            <div className="stat-value">{tasks.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Cảnh báo sau kiểm tra</div>
            <div className="stat-value">
              {hasChecked ? activeWarningsCount : '—'}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Trạng thái danh sách</div>
            <div className="stat-value" style={{ fontSize: 15 }}>
              {overallStatus}
            </div>
          </div>
        </div>
      </header>

      <main className="main-grid">
        <div className="left-col">
          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">
                  <FileText size={17} color="#2563eb" />
                  Meeting Notes gốc (Tham chiếu)
                </h2>
                <p className="card-subtitle">
                  Dữ liệu giả lập chuẩn của nhóm – dùng để đối chiếu khi tạo và kiểm tra công việc.
                </p>
              </div>
            </div>
            <ol className="notes-list">
              {MEETING_NOTES_FIXTURE.map((note) => (
                <li key={note.id}>{note.text}</li>
              ))}
            </ol>
          </section>

          <TaskForm
            editingTask={editingTask}
            onSave={handleSaveTask}
            onCancelEdit={() => setEditingTask(null)}
          />

          <TaskList
            tasks={tasks}
            findings={findings}
            onEdit={(task) => {
              setEditingTask(task);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDelete={handleDeleteTask}
          />
        </div>

        <div className="right-col">
          <AICheckerPanel
            tasks={tasks}
            findings={findings}
            hasChecked={hasChecked}
            isChecking={isChecking}
            onRunCheck={handleRunCheck}
            onEditTask={handleEditFromFinding}
            onResolveFinding={handleResolveFinding}
            onIgnoreFinding={handleIgnoreFinding}
            onApplySuggestion={handleApplySuggestion}
            onFeedback={handleFeedback}
          />
        </div>
      </main>
    </div>
  );
}
