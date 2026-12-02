import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Edit2,
  EyeOff,
  HelpCircle,
  Loader2,
  RefreshCw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { AIFinding, FeedbackRating, TaskItem } from '../types';

interface AICheckerPanelProps {
  tasks: TaskItem[];
  findings: AIFinding[];
  hasChecked: boolean;
  isChecking: boolean;
  onRunCheck: () => void;
  onEditTask: (taskId: string) => void;
  onResolveFinding: (findingId: string) => void;
  onIgnoreFinding: (findingId: string) => void;
  onApplySuggestion: (finding: AIFinding) => void;
  onFeedback: (findingId: string, rating: FeedbackRating, comment?: string) => void;
}

export const AICheckerPanel: React.FC<AICheckerPanelProps> = ({
  tasks,
  findings,
  hasChecked,
  isChecking,
  onRunCheck,
  onEditTask,
  onResolveFinding,
  onIgnoreFinding,
  onApplySuggestion,
  onFeedback,
}) => {
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  function renderVerdictBadge(verdict: AIFinding['verdict']) {
    if (verdict === 'Có căn cứ') {
      return (
        <span className="verdict-badge verdict-grounded">
          <CheckCircle2 size={13} />
          Có căn cứ
        </span>
      );
    }
    if (verdict === 'Chưa rõ') {
      return (
        <span className="verdict-badge verdict-unclear">
          <HelpCircle size={13} />
          Chưa rõ
        </span>
      );
    }
    return (
      <span className="verdict-badge verdict-contradiction">
        <AlertTriangle size={13} />
        Mâu thuẫn
      </span>
    );
  }

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            <Sparkles size={17} color="#2563eb" />
            AI Checker (Mô phỏng theo yêu cầu)
          </h2>
          <p className="card-subtitle">
            AI chỉ kiểm tra khi bạn nhấn nút và không tự động sửa dữ liệu.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          disabled={tasks.length === 0 || isChecking}
          onClick={onRunCheck}
        >
          {isChecking ? (
            <>
              <Loader2 size={15} className="spin" />
              Đang kiểm tra...
            </>
          ) : hasChecked ? (
            <>
              <RefreshCw size={15} />
              Kiểm tra lại
            </>
          ) : (
            <>
              <Sparkles size={15} />
              Kiểm tra bằng AI
            </>
          )}
        </button>
      </div>

      <div className="ai-disclaimer">
        <strong>Lưu ý minh bạch:</strong> Đây là AI Checker mô phỏng (rule-based) đối chiếu trực tiếp với 5 mục Meeting Notes, không kết nối LLM/backend thật và không hiển thị % độ tin cậy chưa hiệu chuẩn.
      </div>

      {!hasChecked ? (
        <div className="empty-state">
          {tasks.length === 0
            ? 'Hãy tạo ít nhất 1 công việc, sau đó nhấn "Kiểm tra bằng AI" để rà soát.'
            : 'Bạn đã có danh sách công việc. Nhấn "Kiểm tra bằng AI" khi muốn đối chiếu với Meeting Notes.'}
        </div>
      ) : findings.length === 0 ? (
        <div className="empty-state">Không có kết quả kiểm tra nào.</div>
      ) : (
        <div className="task-list">
          {findings.map((finding) => {
            const isWarning = finding.verdict !== 'Có căn cứ';
            return (
              <div
                key={finding.id}
                className={`finding-card ${
                  finding.resolution === 'ignored'
                    ? 'is-ignored'
                    : finding.resolution === 'resolved'
                    ? 'is-resolved'
                    : ''
                }`}
              >
                <div className="task-item-header">
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>
                      {finding.taskTitle}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-subtle)' }}>
                      Trường kiểm tra: <strong>{finding.field}</strong>
                    </div>
                  </div>
                  {renderVerdictBadge(finding.verdict)}
                </div>

                <div style={{ fontSize: 13 }}>{finding.reason}</div>

                {finding.sourceQuotes.length > 0 && (
                  <div className="finding-source">
                    <strong>Nguồn Meeting Notes:</strong>
                    {finding.sourceQuotes.map((q, idx) => (
                      <div key={idx} style={{ marginTop: 3 }}>
                        {q}
                      </div>
                    ))}
                  </div>
                )}

                {finding.suggestion && finding.resolution === 'pending' && (
                  <div className="finding-suggestion">
                    <span>
                      <strong>Gợi ý (đề xuất):</strong> {finding.suggestion}
                    </span>
                    {finding.suggestedPatch && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onApplySuggestion(finding)}
                      >
                        Áp dụng gợi ý
                      </button>
                    )}
                  </div>
                )}

                {isWarning && (
                  <div className="finding-controls">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onEditTask(finding.taskId)}
                    >
                      <Edit2 size={13} />
                      Tự sửa nhiệm vụ
                    </button>
                    {finding.resolution !== 'resolved' && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onResolveFinding(finding.id)}
                      >
                        <CheckCircle2 size={13} />
                        Đánh dấu đã xử lý
                      </button>
                    )}
                    {finding.resolution !== 'ignored' && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onIgnoreFinding(finding.id)}
                      >
                        <EyeOff size={13} />
                        Bỏ qua cảnh báo
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={onRunCheck}
                    >
                      <RefreshCw size={13} />
                      Kiểm tra lại
                    </button>
                  </div>
                )}

                <div className="feedback-row">
                  <span>Phản hồi cảnh báo:</span>
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      finding.feedbackRating === 'helpful' ? 'btn-primary' : 'btn-ghost'
                    }`}
                    onClick={() =>
                      onFeedback(finding.id, 'helpful', commentInputs[finding.id])
                    }
                  >
                    <ThumbsUp size={12} />
                    Đúng
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      finding.feedbackRating === 'inappropriate' ? 'btn-primary' : 'btn-ghost'
                    }`}
                    onClick={() =>
                      onFeedback(finding.id, 'inappropriate', commentInputs[finding.id])
                    }
                  >
                    <ThumbsDown size={12} />
                    Không phù hợp
                  </button>
                  <input
                    type="text"
                    className="form-input"
                    style={{ padding: '4px 8px', fontSize: 12, flex: 1, minWidth: 140 }}
                    placeholder="Ghi chú phản hồi (tùy chọn)..."
                    value={commentInputs[finding.id] ?? finding.feedbackComment ?? ''}
                    onChange={(e) =>
                      setCommentInputs((prev) => ({
                        ...prev,
                        [finding.id]: e.target.value,
                      }))
                    }
                    onBlur={() => {
                      if (finding.feedbackRating) {
                        onFeedback(
                          finding.id,
                          finding.feedbackRating,
                          commentInputs[finding.id]
                        );
                      }
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
