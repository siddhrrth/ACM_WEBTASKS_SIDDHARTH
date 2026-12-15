import { BookOpen, LogIn, LogOut, Plus, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onOpenAuth: () => void;
  onOpenCreate: () => void;
  onLogout: () => void;
}

export function Navbar({ user, onOpenAuth, onOpenCreate, onLogout }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand">
          <div className="brand-icon">
            <BookOpen size={20} />
          </div>
          <div>
            <span className="brand-title">Student Resource Hub</span>
            <span className="brand-subtitle">Academic Notes, Labs &amp; Study Guides</span>
          </div>
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <button type="button" className="btn btn-primary" onClick={onOpenCreate}>
                <Plus size={16} />
                <span>Share Resource</span>
              </button>
              <div className="user-pill" title={`${user.email} (${user.department})`}>
                <UserIcon size={15} />
                <span>{user.name}</span>
                {user.role === 'admin' && <span className="role-badge">Admin</span>}
              </div>
              <button type="button" className="btn btn-ghost" onClick={onLogout} title="Log out">
                <LogOut size={16} />
                <span className="hide-sm">Logout</span>
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-primary" onClick={onOpenAuth}>
              <LogIn size={16} />
              <span>Sign In / Register</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
