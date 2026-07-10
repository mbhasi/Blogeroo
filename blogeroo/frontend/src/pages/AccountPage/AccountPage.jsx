import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { deleteAccount, updateAccount } from '../../api/auth';
import Avatar from '../../components/Avatar/Avatar';
import { useAuth } from '../../context/AuthContext';
import './AccountPage.css';

export default function AccountPage() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();

  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState(user.name);
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState('');

  const [editingPassword, setEditingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState({});

  const [photoPreview, setPhotoPreview] = useState(null);
  const [savingPhoto, setSavingPhoto] = useState(false);

  const [deleting, setDeleting] = useState(false);

  const saveName = async () => {
    if (!name.trim()) {
      setNameError('Name cannot be empty.');
      return;
    }
    setSavingName(true);
    setNameError('');
    try {
      const res = await updateAccount({ name });
      setUser(res.data);
      setEditingName(false);
    } catch (err) {
      setNameError('Could not update your name. Please try again.');
    } finally {
      setSavingName(false);
    }
  };

  const savePassword = async () => {
    setSavingPassword(true);
    setPasswordErrors({});
    try {
      const res = await updateAccount({
        current_password: currentPassword,
        new_password: newPassword,
      });
      setUser(res.data);
      setEditingPassword(false);
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      const data = err.response?.data || {};
      setPasswordErrors({
        current_password: data.current_password,
        new_password: Array.isArray(data.new_password) ? data.new_password[0] : data.new_password,
      });
    } finally {
      setSavingPassword(false);
    }
  };

  const handlePhotoChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setPhotoPreview(URL.createObjectURL(file));

    const data = new FormData();
    data.append('profile_pic', file);
    setSavingPhoto(true);
    try {
      const res = await updateAccount(data);
      setUser(res.data);
    } catch (err) {
      alert('Could not update your profile photo. Please try again.');
    } finally {
      setSavingPhoto(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (
      !window.confirm(
        'This will permanently delete your account and every blog you have written. This cannot be undone. Continue?'
      )
    ) {
      return;
    }
    setDeleting(true);
    try {
      await deleteAccount();
      logout();
      navigate('/');
    } catch (err) {
      alert('Could not delete your account. Please try again.');
      setDeleting(false);
    }
  };

  return (
    <div className="account-page">
      <h2>Account Settings</h2>

      <section className="account-row">
        <span className="account-label">Name</span>
        {editingName ? (
          <div className="account-edit-inline">
            <input value={name} onChange={(event) => setName(event.target.value)} />
            <button type="button" className="btn btn-small" onClick={saveName} disabled={savingName}>
              {savingName ? 'Saving…' : 'Save'}
            </button>
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() => {
                setEditingName(false);
                setName(user.name);
                setNameError('');
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="account-edit-inline">
            <span className="account-value">{user.name}</span>
            <button type="button" className="btn btn-small" onClick={() => setEditingName(true)}>
              Edit
            </button>
          </div>
        )}
        {nameError && <div className="field-error">{nameError}</div>}
      </section>

      <section className="account-row">
        <span className="account-label">Username</span>
        <span className="account-value">{user.username}</span>
      </section>

      <section className="account-row">
        <span className="account-label">Password</span>
        {editingPassword ? (
          <div className="account-edit-block">
            <input
              type="password"
              placeholder="Current password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
            />
            <input
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
            {passwordErrors.current_password && (
              <div className="field-error">{passwordErrors.current_password}</div>
            )}
            {passwordErrors.new_password && (
              <div className="field-error">{passwordErrors.new_password}</div>
            )}
            <div className="account-edit-block-actions">
              <button
                type="button"
                className="btn btn-small"
                onClick={savePassword}
                disabled={savingPassword}
              >
                {savingPassword ? 'Saving…' : 'Save'}
              </button>
              <button
                type="button"
                className="btn btn-small btn-ghost"
                onClick={() => {
                  setEditingPassword(false);
                  setCurrentPassword('');
                  setNewPassword('');
                  setPasswordErrors({});
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="account-edit-inline">
            <span className="account-value">••••••••</span>
            <button type="button" className="btn btn-small" onClick={() => setEditingPassword(true)}>
              Edit
            </button>
          </div>
        )}
      </section>

      <section className="account-row">
        <span className="account-label">Profile Photo</span>
        <div className="account-edit-inline">
          <Avatar src={photoPreview || user.profile_pic} name={user.name} size={56} />
          <label className="btn btn-small btn-ghost btn-file">
            {savingPhoto ? 'Saving…' : 'Change'}
            <input type="file" accept="image/*" hidden onChange={handlePhotoChange} disabled={savingPhoto} />
          </label>
        </div>
      </section>

      <section className="account-danger">
        <button type="button" className="btn btn-danger" onClick={handleDeleteAccount} disabled={deleting}>
          {deleting ? 'Deleting account…' : 'Delete Account'}
        </button>
      </section>
    </div>
  );
}
