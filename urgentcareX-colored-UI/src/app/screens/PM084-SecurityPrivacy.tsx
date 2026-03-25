import { useState } from 'react';
import { Button } from '../components/ui/button';
import { ArrowLeft, Lock, Shield, ChevronRight, Trash2, X, AlertTriangle } from 'lucide-react';

interface SecurityPrivacyProps {
  onNavigate: (section: string) => void;
  onBack: () => void;
  onDeleteAccount?: () => void;
}

export default function SecurityPrivacy({ onNavigate, onBack, onDeleteAccount }: SecurityPrivacyProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8B1A2B] to-[#D72638] flex items-center px-4 py-4">
        <button onClick={onBack} className="p-2">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <h2 className="text-lg font-semibold text-white ml-2">Security & Privacy</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Security */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-[#1F2937] mb-4">Security</h3>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('change-password')}
              className="w-full flex items-center justify-between p-4 bg-white border border-[#E5E7EB] rounded-xl hover:border-[#D72638] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#6B7280]" />
                <span className="text-base text-[#1F2937]">Change Password</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
        </div>

        {/* Privacy */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-[#1F2937] mb-4">Privacy</h3>
          <div className="space-y-3">
            <button
              onClick={() => setShowDeleteModal(true)}
              className="w-full flex items-center justify-between p-4 bg-white border border-[#EF4444] rounded-xl hover:bg-[#EF4444]/5 transition-colors"
            >
              <span className="text-base text-[#EF4444] font-medium">Delete Account</span>
              <ChevronRight className="w-5 h-5 text-[#EF4444]" />
            </button>
          </div>
        </div>

        {/* HIPAA Compliance */}
        <div className="bg-[#FEF2F2] border-l-4 border-[#D72638] rounded-xl p-4">
          <h3 className="text-sm font-semibold text-[#1F2937] mb-2">
            🔒 HIPAA Compliant
          </h3>
          <p className="text-sm text-[#6B7280]">
            Your health information is protected and encrypted according to HIPAA regulations. We never share your data without your explicit consent.
          </p>
        </div>
      </div>

      {/* Delete Account Modal with Glassmorphism */}
      {showDeleteModal && (
        <div className="absolute inset-0 z-50 flex items-end justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          />

          {/* Modal */}
          <div className="relative w-full bg-white/80 backdrop-blur-xl border-t border-white/40 rounded-t-3xl p-6 pb-8 shadow-2xl" style={{ boxShadow: '0 -10px 40px rgba(0,0,0,0.15)' }}>
            {/* Close button */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-[#1F2937]">Delete Account</h3>
              <button onClick={() => setShowDeleteModal(false)} className="p-1">
                <X className="w-5 h-5 text-[#6B7280]" />
              </button>
            </div>

            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 bg-[#FEE2E2] rounded-full flex items-center justify-center">
                <Trash2 className="w-7 h-7 text-[#EF4444]" />
              </div>
            </div>

            {/* Title */}
            <h4 className="text-lg font-bold text-[#1F2937] text-center mb-2">
              Delete Your Account?
            </h4>

            {/* Description */}
            <p className="text-sm text-[#6B7280] text-center mb-5">
              This action cannot be undone. All your data will be permanently deleted.
            </p>

            {/* Warning Box */}
            <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-[#EF4444]" />
                <span className="text-sm font-semibold text-[#EF4444]">You will lose:</span>
              </div>
              <ul className="text-sm text-[#1F2937] space-y-1.5 ml-6">
                <li>• All current appointments</li>
                <li>• Your health Profile</li>
                <li>• Booking history and chat history</li>
                <li>• Account information</li>
              </ul>
            </div>

            {/* Buttons */}
            <Button
              onClick={() => {
                setShowDeleteModal(false);
                onDeleteAccount?.();
              }}
              className="w-full h-[52px] bg-[#EF4444] text-white rounded-xl text-base font-medium hover:bg-[#DC2626] mb-3"
            >
              Yes, Delete My Account
            </Button>

            <button
              onClick={() => setShowDeleteModal(false)}
              className="w-full text-center text-base font-medium text-[#6B7280] hover:text-[#1F2937] py-2"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
