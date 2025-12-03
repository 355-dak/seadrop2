"use client";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function WhatsappIcon() {
  const pathname = usePathname();
  const [tooltipClosed, setTooltipClosed] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = "https://wa.me/18329978640";

  const handleCloseTooltip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTooltipClosed(true);
    setShowTooltip(false);
  };

  const handleMouseEnter = () => {
    if (tooltipClosed) setShowTooltip(true);
  };

  const handleMouseLeave = () => {
    if (tooltipClosed) setShowTooltip(false);
  };

  useEffect(() => {
    if (!showTooltip) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target as Node)
      ) {
        setTooltipClosed(true);
        setShowTooltip(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, [showTooltip]);

  const shouldShow = !pathname?.includes("login") && !pathname?.includes("signup");

  return shouldShow ? (
    <>
      <style>
        {`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          15% { transform: translateY(-18px); }
          30% { transform: translateY(0); }
        }
        .whatsapp-bounce {
          animation: bounce 0.8s cubic-bezier(.68,-0.55,.27,1.55) infinite;
          animation-delay: 2s;
        }
        .whatsapp-tooltip {
          position: fixed;
          right: 24px;
          bottom: 80px;
          background: #fff;
          color: #222;
          padding: 10px 32px 10px 16px;
          border-radius: 24px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          font-size: 15px;
          z-index: 1001;
          white-space: nowrap;
          opacity: 0.95;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .whatsapp-tooltip-close {
          background: none;
          border: none;
          color: #888;
          font-size: 18px;
          cursor: pointer;
          margin-left: 8px;
          padding: 0;
        }
      `}
      </style>
      {showTooltip && (
        <div className="whatsapp-tooltip" ref={tooltipRef}>
          You can order us directly
          <button
            className="whatsapp-tooltip-close"
            aria-label="Close"
            onClick={handleCloseTooltip}
          >
            ×
          </button>
        </div>
      )}
      <img
        src="/images/whatsapp.svg"
        alt="WhatsApp"
        className="whatsapp-bounce"
        style={{
          // backgroundColor: "white",
          // borderRadius: "50%",
          position: "fixed",
          right: "24px",
          bottom: "24px",
          width: "48px",
          height: "48px",
          zIndex: 1000,
          cursor: "pointer",
        }}
        onClick={() => window.open(whatsappUrl, "_blank")}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        title="+92 3351724336"
      />
    </>
  ) : null;
}
