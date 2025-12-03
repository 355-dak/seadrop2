import React, { useState } from "react";
import DeleteDialog from "./DeleteDialog";
import PasswordEmailSent from "./PasswordEmailSent";
import { deleteUserAccount, updateUserPassword } from "@/services/apicall";

// ---------------- Password Update Popup ----------------
interface PasswordUpdatePopupProps {
  onUpdate: (currentPassword: string, newPassword: string) => void;
  onCancel: () => void;
}

const PasswordUpdatePopup: React.FC<PasswordUpdatePopupProps> = ({
  onUpdate,
  onCancel,
}) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords don't match");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setError("");
    onUpdate(currentPassword, newPassword);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-3">
      <div className="bg-[#040f1f] p-6 rounded-lg w-full max-w-sm sm:max-w-md">
        <h2 className="text-lg sm:text-xl font-bold mb-4 text-white">
          Update Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: "Current Password", value: currentPassword, setter: setCurrentPassword, placeholder: "Current Password" },
            { label: "New Password", value: newPassword, setter: setNewPassword, placeholder: "New Password" },
            { label: "Confirm New Password", value: confirmPassword, setter: setConfirmPassword, placeholder: "Confirm New Password" },
          ].map((field, idx) => (
            <div key={idx} className="flex flex-col items-start">
              <label className="block text-sm font-medium mb-1 text-white">
                {field.label}
              </label>
              <input
                placeholder={field.placeholder}
                type="password"
                value={field.value}
                onChange={(e) => field.setter(e.target.value)}
                className="w-full p-2 border rounded bg-transparent text-white text-sm"
                required
                minLength={8}
              />
            </div>
          ))}

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border rounded text-sm hover:bg-gray-100 hover:text-black transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ---------------- Security Tab ----------------
function SecurityTab({ locale, dict }: any) {
  const [isShow, setIsShow] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [showPasswordUpdate, setShowPasswordUpdate] = useState(false);

  const handlePasswordUpdate = (
    currentPassword: string,
    newPassword: string
  ) => {
    console.log("Password updated:", { currentPassword, newPassword });
    setShowPasswordUpdate(false);
    // TODO: API call
  };

  const updatePassword = async () => {
    try {
      let res = await updateUserPassword(localStorage.getItem("seaDropEmail"));
      console.log("Password update response:", res);
      if(res.success=='true'){
        setIsEmailSent(true);
      }
    } catch (error) {
      console.error("Error updating password:", error);
    }
  };

  const deleteUserAccountPerment = async () => {
    try {
      let res = await deleteUserAccount();
      console.log("Account deletion response:", res);

      localStorage.removeItem("seaDropToken");
      window.location.reload();
    } catch (error) {
      console.error("Error deleting account:", error);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 sm:p-6">
      <button
        className="uppercase w-full sm:w-3/4 md:w-1/2 bg-[#0061E0] rounded-lg p-2 text-sm sm:text-base hover:bg-opacity-80 text-white transition"
        // onClick={() => setShowPasswordUpdate(true)}
        onClick={() => updatePassword()}
      >
        {dict.setting.updateYourPassword}
      </button>

      <button
        className="uppercase w-full sm:w-3/4 md:w-1/2 bg-[#DC4437] rounded-lg p-2 text-sm sm:text-base hover:bg-opacity-80 text-white transition"
        onClick={() => setIsShow(true)}
      >
        {dict.setting.deleteYourAccount}
      </button>

      {isShow && (
        <DeleteDialog
          onConfirm={() => deleteUserAccountPerment()}
          onCancel={() => setIsShow(false)}
        />
      )}

      {isEmailSent && (
        <PasswordEmailSent onCancel={() => setIsEmailSent(false)} />
      )}

      {showPasswordUpdate && (
        <PasswordUpdatePopup
          onUpdate={handlePasswordUpdate}
          onCancel={() => setShowPasswordUpdate(false)}
        />
      )}
    </div>
  );
}

export default SecurityTab;
