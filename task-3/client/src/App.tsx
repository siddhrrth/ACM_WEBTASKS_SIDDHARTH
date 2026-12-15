import { useCallback, useEffect, useState } from 'react';
import { BookOpen, Filter, Loader2, Plus, Search, RefreshCw } from 'lucide-react';
import { api, ApiError } from './api/client';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { ResourceCard } from './components/ResourceCard';
import { AuthModal } from './components/AuthModal';
import { ResourceFormModal } from './components/ResourceFormModal';
import { ResourceDetailModal } from './components/ResourceDetailModal';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { ToastContainer, ToastMessage } from './components/Toast';
import {
  RESOURCE_CATEGORIES,
  Resource,
  ResourcePayload,
  SEMESTERS,
  User,
} from './types';

function HubDashboard() {
  const { user, token, setSession, logout } = useAuth();

  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [semesterFilter, setSemesterFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [viewingResourceId, setViewingResourceId] = useState<number | null>(null);
  const [deletingResource, setDeletingResource] = useState<Resource | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((type: 'success' | 'error', message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const fetchResources = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const res = await api.getResources({
        q: searchQuery.trim() || undefined,
        category: categoryFilter,
        semester: semesterFilter,
        sort: sortOrder,
      });
      setResources(res.resources);
    } catch (err) {
      setFetchError(
        err instanceof ApiError ? err.message : 'Failed to load resources from the server.'
      );
    } finally {
      setLoading(false);
    }
  }, [searchQuery, categoryFilter, semesterFilter, sortOrder]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchResources();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchResources]);

  const handleAuthSuccess = (nextUser: User, nextToken: string, mode: 'login' | 'register') => {
    setSession(nextUser, nextToken);
    notify(
      'success',
      mode === 'login' ? `Welcome back, ${nextUser.name}!` : `Account created! Welcome, ${nextUser.name}.`
    );
  };

  const handleLogout = () => {
    logout();
    notify('success', 'You have been logged out.');
  };

  const handleSaveResource = async (payload: ResourcePayload, editingId?: number) => {
    if (!token) {
      setAuthModalOpen(true);
      throw new ApiError(401, 'Please sign in to share or edit resources.');
    }

    if (editingId) {
      const res = await api.updateResource(editingId, payload, token);
      setResources((prev) => prev.map((r) => (r.id === editingId ? res.resource : r)));
      notify('success', 'Resource updated successfully.');
    } else {
      const res = await api.createResource(payload, token);
      setResources((prev) => [res.resource, ...prev]);
      notify('success', 'Resource published successfully.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingResource || !token) return;
    setIsDeleting(true);
    try {
      await api.deleteResource(deletingResource.id, token);
      setResources((prev) => prev.filter((r) => r.id !== deletingResource.id));
      notify('success', 'Resource deleted.');
      setDeletingResource(null);
    } catch (err) {
      notify('error', err instanceof ApiError ? err.message : 'Failed to delete resource.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCommentCountChange = (resourceId: number, delta: number) => {
    setResources((prev) =>
      prev.map((r) =>
        r.id === resourceId ? { ...r, comment_count: Math.max(0, r.comment_count + delta) } : r
      )
    );
  };

  return (
    <div className="app-shell">
      <Navbar
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenCreate={() => {
          setEditingResource(null);
          setFormModalOpen(true);
        }}
        onLogout={handleLogout}
      />

      <main className="container main-content">
        <section className="hero-banner">
          <div>
            <h1>Discover &amp; Share Verified Study Resources</h1>
            <p>
              Browse lecture notes, lab manuals, past papers, and project guides contributed by
              students across departments.
            </p>
          </div>
          {!user && (
            <button type="button" className="btn btn-primary" onClick={() => setAuthModalOpen(true)}>
              <Plus size={16} />
              <span>Sign In to Contribute</span>
            </button>
          )}
        </section>

        <section className="filters-bar" aria-label="Search and filter resources">
          <div className="search-box">
            <Search size={17} />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, course code (e.g. CS201), or topic..."
            />
          </div>

          <div className="filter-controls">
            <div className="select-wrap">
              <Filter size={15} />
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                {RESOURCE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <select
              aria-label="Filter by semester"
              value={semesterFilter}
              onChange={(e) => setSemesterFilter(e.target.value)}
            >
              {SEMESTERS.map((sem) => (
                <option key={sem} value={sem}>
                  {sem === 'All' ? 'All Semesters' : sem}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort resources"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </section>

        {loading ? (
          <div className="center-state">
            <Loader2 size={28} className="spin" />
            <p>Loading resources from PostgreSQL...</p>
          </div>
        ) : fetchError ? (
          <div className="error-state">
            <p>{fetchError}</p>
            <button type="button" className="btn btn-secondary" onClick={fetchResources}>
              <RefreshCw size={15} />
              <span>Retry</span>
            </button>
          </div>
        ) : resources.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={36} />
            <h3>No matching resources found</h3>
            <p>Try clearing your search filters or be the first to share a resource!</p>
          </div>
        ) : (
          <section className="resource-grid">
            {resources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                currentUser={user}
                onView={(res) => setViewingResourceId(res.id)}
                onEdit={(res) => {
                  setEditingResource(res);
                  setFormModalOpen(true);
                }}
                onDelete={(res) => setDeletingResource(res)}
              />
            ))}
          </section>
        )}
      </main>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <ResourceFormModal
        isOpen={formModalOpen}
        editingResource={editingResource}
        onClose={() => {
          setFormModalOpen(false);
          setEditingResource(null);
        }}
        onSubmit={handleSaveResource}
      />

      <ResourceDetailModal
        resourceId={viewingResourceId}
        currentUser={user}
        token={token}
        onClose={() => setViewingResourceId(null)}
        onCommentCountChange={handleCommentCountChange}
        onNotify={notify}
      />

      <ConfirmDeleteModal
        resource={deletingResource}
        deleting={isDeleting}
        onCancel={() => setDeletingResource(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <HubDashboard />
    </AuthProvider>
  );
}

export default App;
