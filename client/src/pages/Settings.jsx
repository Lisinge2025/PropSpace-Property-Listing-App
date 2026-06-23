import { useState } from 'react';
import { usersApi } from '../api/users.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import InputField from '../components/ui/InputField.jsx';
import Button from '../components/ui/Button.jsx';

export default function Settings() {
  const { user, setUser } = useAuth();
  const { notify } = useToast();

  const [profile, setProfile] = useState({
    username: user?.username || '',
    phone: user?.phone || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  const [pwd, setPwd] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwdErrors, setPwdErrors] = useState({});
  const [savingPwd, setSavingPwd] = useState(false);

  const updateProfile = (key) => (e) => {
    setProfile((p) => ({ ...p, [key]: e.target.value }));
    setProfileErrors((prev) => ({ ...prev, [key]: undefined }));
  };
  const updatePwd = (key) => (e) => {
    setPwd((p) => ({ ...p, [key]: e.target.value }));
    setPwdErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    const next = {};
    if (profile.username.trim().length < 2) next.username = 'Name must be at least 2 characters';
    setProfileErrors(next);
    if (Object.keys(next).length) return;

    setSavingProfile(true);
    try {
      const { user: updated } = await usersApi.updateProfile(profile);
      setUser(updated);
      notify('Profile updated successfully!');
    } catch (err) {
      notify(err.message || 'Could not update profile', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    const next = {};
    if (!pwd.currentPassword) next.currentPassword = 'Current password is required';
    if (pwd.newPassword.length < 6) next.newPassword = 'New password must be at least 6 characters';
    if (pwd.newPassword !== pwd.confirmPassword) next.confirmPassword = 'Passwords do not match';
    setPwdErrors(next);
    if (Object.keys(next).length) return;

    setSavingPwd(true);
    try {
      await usersApi.changePassword({
        currentPassword: pwd.currentPassword,
        newPassword: pwd.newPassword,
      });
      notify('Security settings updated.');
      setPwd({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      notify(err.message || 'Could not update password', 'error');
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto h-screen pb-24 md:pb-0">
      <div className="max-w-4xl mx-auto py-xl px-gutter">
        <header className="mb-xl">
          <h2 className="font-heading text-headline-lg text-primary mb-xs">Account Settings</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Manage your professional profile and security preferences.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          {/* General info */}
          <section className="lg:col-span-12 glass-card rounded-xl p-lg border border-outline-variant shadow-card">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant pb-md">
              <span className="material-symbols-outlined text-secondary">person_edit</span>
              <h3 className="font-heading text-headline-md text-primary">General Info</h3>
            </div>
            <form onSubmit={saveProfile} className="grid grid-cols-1 md:grid-cols-3 gap-xl">
              <div className="flex flex-col items-center gap-md">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface-container shadow-md bg-primary-container flex items-center justify-center text-on-primary">
                  {profile.avatarUrl ? (
                    <img src={profile.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-5xl">person</span>
                  )}
                </div>
                <p className="font-body text-caption text-center text-on-surface-variant max-w-[150px]">
                  Paste an image URL below to update your avatar.
                </p>
              </div>

              <div className="md:col-span-2 space-y-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <InputField label="Full Name" value={profile.username} onChange={updateProfile('username')} error={profileErrors.username} />
                  <InputField label="Phone Number" type="tel" value={profile.phone} onChange={updateProfile('phone')} placeholder="+237 6 77 01 23 45" />
                </div>
                <InputField label="Email Address" type="email" value={user?.email || ''} disabled className="opacity-70 cursor-not-allowed" />
                <InputField label="Avatar URL" value={profile.avatarUrl} onChange={updateProfile('avatarUrl')} placeholder="https://..." />
                <Button type="submit" loading={savingProfile}>Save Changes</Button>
              </div>
            </form>
          </section>

          {/* Security */}
          <section className="lg:col-span-8 glass-card rounded-xl p-lg border border-outline-variant shadow-card">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant pb-md">
              <span className="material-symbols-outlined text-secondary">security</span>
              <h3 className="font-heading text-headline-md text-primary">Security</h3>
            </div>
            <form onSubmit={savePassword} className="space-y-md">
              <InputField label="Current Password" type="password" placeholder="••••••••" value={pwd.currentPassword} onChange={updatePwd('currentPassword')} error={pwdErrors.currentPassword} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <InputField label="New Password" type="password" placeholder="••••••••" value={pwd.newPassword} onChange={updatePwd('newPassword')} error={pwdErrors.newPassword} />
                <InputField label="Confirm New Password" type="password" placeholder="••••••••" value={pwd.confirmPassword} onChange={updatePwd('confirmPassword')} error={pwdErrors.confirmPassword} />
              </div>
              <Button type="submit" variant="outline" loading={savingPwd}>Update Password</Button>
            </form>
          </section>

          {/* Account status */}
          <section className="lg:col-span-4 flex flex-col gap-lg">
            <div className="glass-card rounded-xl p-lg border border-outline-variant shadow-card bg-primary-container text-on-primary-container">
              <h4 className="font-body text-label-md text-white mb-md">Account Status</h4>
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-secondary-container">verified_user</span>
                </div>
                <div>
                  <p className="font-body text-label-md text-white">Verified Member</p>
                  <p className="font-body text-caption text-on-primary-container">
                    Since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '—'}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-xl text-center pb-xl">
          <p className="font-body text-caption text-on-tertiary-container">
            © {new Date().getFullYear()} PropSpace. The Trusted Advisor in Real Estate.
          </p>
        </div>
      </div>
    </div>
  );
}
