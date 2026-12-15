import { ExternalLink, MessageSquare, Pencil, Trash2, Eye } from 'lucide-react';
import { Resource, User } from '../types';

interface ResourceCardProps {
  resource: Resource;
  currentUser: User | null;
  onView: (resource: Resource) => void;
  onEdit: (resource: Resource) => void;
  onDelete: (resource: Resource) => void;
}

export function ResourceCard({
  resource,
  currentUser,
  onView,
  onEdit,
  onDelete,
}: ResourceCardProps) {
  const canModify =
    Boolean(currentUser) &&
    (currentUser?.id === resource.user_id || currentUser?.role === 'admin');

  const formattedDate = new Date(resource.created_at).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className="resource-card">
      <div className="card-top">
        <span className="badge badge-category">{resource.category}</span>
        <div className="card-meta-badges">
          <span className="badge badge-course">{resource.course_code}</span>
          <span className="badge badge-sem">{resource.semester}</span>
        </div>
      </div>

      <h3 className="card-title" onClick={() => onView(resource)}>
        {resource.title}
      </h3>
      <p className="card-desc">{resource.description}</p>

      <div className="card-author">
        <span>
          Shared by <strong>{resource.author_name}</strong> · {resource.author_department}
        </span>
        <span>{formattedDate}</span>
      </div>

      <div className="card-footer">
        <div className="card-links">
          <a
            href={resource.resource_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLink size={14} />
            <span>Open Link</span>
          </a>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onView(resource)}>
            <Eye size={14} />
            <span>Details</span>
            <span className="comment-count">
              <MessageSquare size={12} /> {resource.comment_count}
            </span>
          </button>
        </div>

        {canModify && (
          <div className="card-owner-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => onEdit(resource)}
              title="Edit resource"
              aria-label="Edit resource"
            >
              <Pencil size={15} />
            </button>
            <button
              type="button"
              className="icon-btn icon-btn-danger"
              onClick={() => onDelete(resource)}
              title="Delete resource"
              aria-label="Delete resource"
            >
              <Trash2 size={15} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
