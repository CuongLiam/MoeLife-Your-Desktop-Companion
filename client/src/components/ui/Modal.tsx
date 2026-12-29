import { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-[520px]",
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140f26]/45 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`glass-card relative flex max-h-[88vh] w-full flex-col overflow-hidden rounded-[24px] p-6 ${maxWidthClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[20px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ece8fa] text-[#575270] transition hover:bg-[#e1dbf5] dark:bg-white/10 dark:text-[#cfc8eb] dark:hover:bg-white/20"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="flex-1 overflow-auto pr-1">{children}</div>
      </div>
    </div>
  );
}
