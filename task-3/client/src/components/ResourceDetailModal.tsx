import { FormEvent, useEffect, useState } from 'react';
import { ExternalLink, Loader2, Send, Trash2, X } from 'lucide-react';
import { api, ApiError } from '../api/client';
import { Resource, ResourceComment, User } from '../types';

interface ResourceDetailModalProps {
  resourceId: number | null;
  currentUser: User | null;
  token: string | null;
  onClose: () => void;
  onCommentCountChange: (resourceId: number, delta: number) => void;
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export function ResourceDetailModal({
  resourceId,
  currentUser,
  token,
  onClose,
  onCommentCountChange,
  onNotify,
}: ResourceDetailModalProps) {
  const [resource, setResource] = useState<Resource | null>(null);
  const [comments, setComments] = useState<ResourceComment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [commentBody, setCommentBody] = useState('');
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    if (!resourceId) return;
    setLoading(true);
    setError(null);
    api
      .getResourceById(resourceId)
      .then((res) => {
        setResource(res.resource);
        setComments(res.comments);
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : 'Failed to load resource details.');
      })
      .finally(() => setLoading(false));
  }, [resourceId]);

  if (!resourceId) return null;

  const handleAddComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !commentBody.trim()) return;
    setPosting(true);
    try {
      const res = await api.addComment(resourceId, commentBody.trim(), token);
      setComments((prev) => [...prev, res.comment]);
      setCommentBody('');
      onCommentCountChange(resourceId, 1);
      onNotify('success', 'Comment posted.');
    } catch (err) {
      onNotify('error', err instanceof ApiError ? err.message : 'Could not post comment.');
    } finally {
      setPosting(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!token) return;
    try {
      await api.deleteComment(resourceId, commentId, token);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      onCommentCountChange(resourceId, -1);
      onNotify('success', 'Comment deleted.');
    } catch (err) {
      onNotify('error', err instanceof ApiError ? err.message : 'Could not delete comment.');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>Resource Details</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {loading && (
          <div className="center-state">
            <Loader2 size={24} className="spin" />
            <span>Loading resource...</span>
          </div>
        )}

        {error && <div className="form-error">{error}</div>}

        {!loading && !error && resource && (
          <div className="detail-body">
            <div className="card-top">
              <span className="badge badge-category">{resource.category}</span>
              <div className="card-meta-badges">
                <span className="badge badge-course">{resource.course_code}</span>
                <span className="badge badge-sem">{resource.semester}</span>
              </div>
            </div>

            <h3 className="detail-title">{resource.title}</h3>
            <p className="detail-author">
              Uploaded by <strong>{resource.author_name}</strong> ({resource.author_department})
            </p>
            <p className="detail-desc">{resource.description}</p>

            <a
              href={resource.resource_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} />
              <span>Open External Resource</span>
            </a>

            <div className="comments-section">
              <h4>Discussion &amp; Notes ({comments.length})</h4>

              {comments.length === 0 ? (
                <p className="empty-comments">No comments yet. Share a helpful tip or question!</p>
              ) : (
                <ul className="comments-list">
                  {comments.map((comment) => {
                    const canDelete =
                      Boolean(currentUser) &&
                      (currentUser?.id === comment.user_id || currentUser?.role === 'admin');
                    return (
                      <li key={comment.id} className="comment-item">
                        <div className="comment-header">
                          <span>
                            <strong>{comment.author_name}</strong> · {comment.author_department}
                          </span>
                          {canDelete && (
                            <button
                              type="button"
                              className="icon-btn icon-btn-danger"
                              onClick={() => handleDeleteComment(comment.id)}
                              title="Delete comment"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                        <p>{comment.body}</p>
                      </li>
                    );
                  })}
                </ul>
              )}

              {currentUser ? (
                <form onSubmit={handleAddComment} className="comment-form">
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={800}
                    value={commentBody}
                    onChange={(e) => setCommentBody(e.target.value)}
                    placeholder="Add a comment or study tip..."
                  />
                  <button type="submit" className="btn btn-primary btn-sm" disabled={posting}>
                    {posting ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
                    <span>Post</span>
                  </button>
                </form>
              ) : (
                <p className="empty-comments">Sign in to post comments.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
