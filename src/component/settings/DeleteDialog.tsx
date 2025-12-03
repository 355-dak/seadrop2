// components/ConfirmationDialog.tsx

import React from "react";

interface ConfirmationDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteDialog: React.FC<ConfirmationDialogProps> = ({
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-transparent bg-opacity-50">
      <div className="bg-[#06172e] border border-gray-400 rounded-lg shadow-lg p-6 max-w-sm">
        <h2 className="text-xl font-bold mb-4 text-white">
          Are you sure you want to delete this account?
        </h2>
        <p className="text-[#C9C9C9] mb-6">This action is irreversible.</p>
        <div className="flex flex-col gap-4">
          <button
            onClick={onConfirm}
            className="bg-red-600 text-white rounded-md px-4 py-2 hover:bg-red-700"
          >
            DELETE
          </button>
          <button
            onClick={onCancel}
            className="bg-[#81B1F0] text-white rounded-md px-4 py-2 hover:bg-opacity-50"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteDialog;
