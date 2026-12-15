import { FormEvent, useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { ApiError } from '../api/client';
import {
  RESOURCE_CATEGORIES,
  Resource,
  ResourceCategory,
  ResourcePayload,
  SEMESTERS,
} from '../types';

interface ResourceFormModalProps {
  isOpen: boolean;
  editingResource: Resource | null;
  onClose: () => void;
  onSubmit: (payload: ResourcePayload, editingId?: number) => Promise<void>;
}

export function ResourceFormModal({
  isOpen,
  editingResource,
  onClose,
  onSubmit,
}: ResourceFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('Lecture Notes');
  const [courseCode, setCourseCode] = useState('');
  const [semester, setSemester] = useState('All');
  const [resourceUrl, setResourceUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editingResource) {
      setTitle(editingResource.title);
      setDescription(editingResource.description);
      setCategory(editingResource.category);
      setCourseCode(editingResource.course_code);
      setSemester(editingResource.semester);
      setResourceUrl(editingResource.resource_url);
    } else {
      setTitle('');
      setDescription('');
      setCategory('Lecture Notes');
      setCourseCode('');
      setSemester('All');
      setResourceUrl('');
    }
    setError(null);
  }, [editingResource, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await onSubmit(
        {
          title: title.trim(),
          description: description.trim(),
          category,
          course_code: courseCode.trim().toUpperCase(),
          semester,
          resource_url: resourceUrl.trim(),
        },
        editingResource?.id
      );
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to save resource.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-lg" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>{editingResource ? 'Edit Academic Resource' : 'Share New Academic Resource'}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="form-error">{error}</div>}

          <label className="field">
            <span>Resource Title</span>
            <input
              type="text"
              required
              minLength={3}
              maxLength={180}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Computer Networks Unit 1-3 Summary"
            />
          </label>

          <div className="field-row">
            <label className="field">
              <span>Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ResourceCategory)}
              >
                {RESOURCE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Course Code</span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={30}
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                placeholder="e.g. CS301"
              />
            </label>

            <label className="field">
              <span>Semester</span>
              <select value={semester} onChange={(e) => setSemester(e.target.value)}>
                {SEMESTERS.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="field">
            <span>Resource URL</span>
            <input
              type="url"
              required
              value={resourceUrl}
              onChange={(e) => setResourceUrl(e.target.value)}
              placeholder="https://drive.google.com/... or https://github.com/..."
            />
          </label>

          <label className="field">
            <span>Description</span>
            <textarea
              required
              rows={4}
              minLength={10}
              maxLength={2000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what topics are covered, prerequisites, or how this resource helps..."
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting && <Loader2 size={16} className="spin" />}
              <span>{editingResource ? 'Save Changes' : 'Publish Resource'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
