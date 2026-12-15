import { AlertTriangle, Loader2, X } from 'lucide-react';
import { Resource } from '../types';

interface ConfirmDeleteModalProps {
  resource: Resource | null;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteModal({
  resource,
  deleting,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!resource) return null;

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal modal-sm" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2 className="danger-heading">
            <AlertTriangle size={18} />
            <span>Delete Resource</span>
          </h2>
          <button type="button" className="icon-btn" onClick={onCancel} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <p className="confirm-text">
          Are you sure you want to delete <strong>{resource.title}</strong>? This action cannot be
          undone and will remove all associated comments.
        </p>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={deleting}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={deleting}>
            {deleting && <Loader2 size={16} className="spin" />}
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}
