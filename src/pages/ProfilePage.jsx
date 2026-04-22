import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import FormInput from "../components/FormInput";
import useAuth from "../hooks/useAuth";
import { formatDate } from "../utils/formatters";

export default function ProfilePage() {
  const { user, updateProfile, changePassword } = useAuth();

  const [profileForm, setProfileForm] = useState({ name: "", email: "" });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [profileErrors, setProfileErrors] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});
  const [isProfileSubmitting, setIsProfileSubmitting] = useState(false);
  const [isPasswordSubmitting, setIsPasswordSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name || "", email: user.email || "" });
    }
  }, [user]);

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
    setProfileErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    setPasswordErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateProfileForm = () => {
    const nextErrors = {};

    if (!profileForm.name.trim()) {
      nextErrors.name = "Name is required";
    }

    if (!profileForm.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(profileForm.email)) {
      nextErrors.email = "Please enter a valid email";
    }

    setProfileErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validatePasswordForm = () => {
    const nextErrors = {};

    if (!passwordForm.currentPassword) {
      nextErrors.currentPassword = "Current password is required";
    }

    if (!passwordForm.newPassword) {
      nextErrors.newPassword = "New password is required";
    } else if (passwordForm.newPassword.length < 6) {
      nextErrors.newPassword = "New password must be at least 6 characters";
    }

    if (!passwordForm.confirmNewPassword) {
      nextErrors.confirmNewPassword = "Please confirm your new password";
    } else if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      nextErrors.confirmNewPassword = "Passwords do not match";
    }

    setPasswordErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();

    if (!validateProfileForm()) {
      return;
    }

    setIsProfileSubmitting(true);
    try {
      await updateProfile({
        name: profileForm.name.trim(),
        email: profileForm.email.trim(),
      });
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setIsProfileSubmitting(false);
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    if (!validatePasswordForm()) {
      return;
    }

    setIsPasswordSubmitting(true);
    try {
      await changePassword(passwordForm);
      toast.success("Password changed successfully");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to change password");
    } finally {
      setIsPasswordSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="card-surface p-5 sm:p-6">
        <h1 className="text-3xl font-bold text-slate-900">Profile</h1>
        <p className="mt-1 text-slate-600">
          Manage your account settings and password.
        </p>

        <div className="mt-4 rounded-xl bg-teal-50 p-4">
          <p className="text-sm text-teal-900">
            <span className="font-semibold">Joined:</span>{" "}
            {formatDate(user?.createdAt)}
          </p>
        </div>
      </section>

      <section className="card-surface p-5 sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">Update Profile</h2>

        <form className="mt-4 space-y-4" onSubmit={handleProfileSubmit}>
          <FormInput
            id="name"
            label="Name"
            value={profileForm.name}
            onChange={handleProfileChange}
            error={profileErrors.name}
            required
          />

          <FormInput
            id="email"
            label="Email"
            type="email"
            value={profileForm.email}
            onChange={handleProfileChange}
            error={profileErrors.email}
            required
          />

          <button
            type="submit"
            className="btn-primary"
            disabled={isProfileSubmitting}
          >
            {isProfileSubmitting ? "Updating..." : "Save Profile"}
          </button>
        </form>
      </section>

      <section className="card-surface p-5 sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">Change Password</h2>

        <form className="mt-4 space-y-4" onSubmit={handlePasswordSubmit}>
          <FormInput
            id="currentPassword"
            label="Current Password"
            type="password"
            value={passwordForm.currentPassword}
            onChange={handlePasswordChange}
            error={passwordErrors.currentPassword}
            required
          />

          <FormInput
            id="newPassword"
            label="New Password"
            type="password"
            value={passwordForm.newPassword}
            onChange={handlePasswordChange}
            error={passwordErrors.newPassword}
            required
          />

          <FormInput
            id="confirmNewPassword"
            label="Confirm New Password"
            type="password"
            value={passwordForm.confirmNewPassword}
            onChange={handlePasswordChange}
            error={passwordErrors.confirmNewPassword}
            required
          />

          <button
            type="submit"
            className="btn-primary"
            disabled={isPasswordSubmitting}
          >
            {isPasswordSubmitting ? "Changing..." : "Change Password"}
          </button>
        </form>
      </section>
    </div>
  );
}
