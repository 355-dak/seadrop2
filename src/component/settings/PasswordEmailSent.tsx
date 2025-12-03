// components/ConfirmationDialog.tsx

import React from "react";

interface ConfirmationDialogProps {
  onCancel: () => void;
}

const PasswordEmailSent: React.FC<ConfirmationDialogProps> = ({ onCancel }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-[#06172e] border border-gray-400 rounded-lg justify-center shadow-lg p-6 max-w-sm">
        <img
          src="/images/emailIcon.png"
          alt="Email"
          className="mx-auto mb-12"
        />
        <p className="text-white mb-12 text-center">
          Your updated password is sent to your registered email address.
        </p>
        <div className="flex justify-center">
          <button
            onClick={onCancel}
            className="bg-[#0061E0] w-[126px] text-white rounded-md px-4 py-2 hover:bg-opacity-50 uppercase"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PasswordEmailSent;
