"use client";
import React from "react";
import { Mail, Phone, MessageCircle } from "lucide-react";

interface SupportOption {
  title: string;
  description: string;
  action: {
    text: string;
    onClick: () => void;
  };
  icon: React.ReactNode;
  additionalInfo?: {
    label: string;
    value: string;
  };
}

const Support: React.FC<{ locale: string; dict: any }> = ({ locale, dict }) => {
  const handleEmailClick = () => {
    window.location.href = "mailto:support@example.com";
  };

  const handleCallClick = () => {
    window.location.href = "tel:+18329978640";
  };

  const handleChatClick = () => {
    window.open("https://wa.me/18329978640", "_blank");
  };

  const supportOptions: SupportOption[] = [
    {
      title: dict.support.email.title,
      description: dict.support.email.description,
      action: {
        text: dict.support.email.action,
        onClick: handleEmailClick,
      },
      icon: <Mail className="w-5 h-5" />,
    },
    {
      title: dict.support.chat.title,
      description: dict.support.chat.description,
      action: {
        text: dict.support.chat.action,
        onClick: handleChatClick,
      },
      icon: <MessageCircle className="w-5 h-5" />,
    },
    // Uncomment if needed
    // {
    //   title: dict.support.call.title,
    //   description: dict.support.call.description,
    //   action: {
    //     text: dict.support.call.action,
    //     onClick: handleCallClick,
    //   },
    //   icon: <Phone className="w-5 h-5" />,
    //   additionalInfo: {
    //     label: dict.support.call.officeLabel,
    //     value: dict.support.call.phone,
    //   },
    // },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8 flex items-center justify-center ">
      <div className="w-full max-w-xl bg-[#0B1A31] rounded-3xl p-8 md:p-10 text-white">
        {/* Header */}
        <h1 className="text-white text-2xl font-semibold text-center mb-4">
          {dict.support.header}
        </h1>
        <p className="text-center mb-8 text-white">
          {dict.support.subHeader}
        </p>

        {/* Support Options */}
        <div className="space-y-8">
          {supportOptions.map((option, index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-blue-500">{option.icon}</span>
                <h2 className="text-white text-lg">{option.title}</h2>
              </div>

              <p className="text-sm">{option.description}</p>

              {option.additionalInfo && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-400">
                    {option.additionalInfo.label}
                  </span>
                  <span className="text-blue-500">
                    {option.additionalInfo.value}
                  </span>
                </div>
              )}

              <button
                onClick={option.action.onClick}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-xl py-3 transition-colors duration-200"
              >
                {option.action.text}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Support;
