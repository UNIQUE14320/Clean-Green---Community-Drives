import React from 'react';
import { ShieldAlert, X, AlertTriangle, CheckCircle2, PhoneCall } from 'lucide-react';

interface SafetyGuidelinesModalProps {
  isOpen: boolean;
  onClose: () => void;
  mentorName?: string;
  mentorPhone?: string;
}

export const SafetyGuidelinesModal: React.FC<SafetyGuidelinesModalProps> = ({
  isOpen,
  onClose,
  mentorName,
  mentorPhone,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-stone-200 overflow-hidden">
        {/* Header */}
        <div className="bg-amber-500/10 border-b border-amber-200/60 p-4 sm:p-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">
                Community Drive Safety Protocol
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">
                Mandatory rules for all volunteers, mentors, and partners
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 p-1.5 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body content */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-sm text-stone-700">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900 text-xs uppercase tracking-wider">
                Critical Safety Directives
              </h3>
              <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                Clean &amp; Green maintains a zero-injury standard. Volunteers must strictly adhere to protective equipment rules.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                1
              </div>
              <div>
                <h4 className="font-semibold text-stone-900 text-sm">Always Wear Heavy-Duty Gloves</h4>
                <p className="text-xs text-stone-600 mt-1">
                  Do not handle waste with bare hands. Use provided heavy rubber or cut-resistant canvas gloves and long-handled tongs at all times.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-rose-50 border border-rose-100">
              <div className="w-6 h-6 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                2
              </div>
              <div>
                <h4 className="font-semibold text-rose-900 text-sm">Never Touch Hazardous, Medical, or Sharp Waste</h4>
                <p className="text-xs text-rose-800 mt-1">
                  Strictly prohibited from touching: broken glass shards, syringes, needles, chemical containers, contaminated bandages, batteries, or animal carcasses.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                3
              </div>
              <div>
                <h4 className="font-semibold text-stone-900 text-sm">Report Immediately to Area Mentor</h4>
                <p className="text-xs text-stone-600 mt-1">
                  If you spot any sharp, hazardous, or suspicious item, mark the area with safety chalk and alert the assigned Area Mentor right away. Only trained personnel with special tongs handle biohazardous material.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                4
              </div>
              <div>
                <h4 className="font-semibold text-stone-900 text-sm">Footwear &amp; Hydration</h4>
                <p className="text-xs text-stone-600 mt-1">
                  Wear closed-toe shoes or gumboots (strictly no slippers or sandals). Stay hydrated with personal reusable water bottles. First-aid kit is available at the Mentor Desk.
                </p>
              </div>
            </div>
          </div>

          {mentorName && mentorPhone && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider">
                  Assigned Area Mentor Contact
                </span>
                <p className="text-xs font-semibold text-stone-900">{mentorName}</p>
              </div>
              <a
                href={`tel:${mentorPhone}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-700 text-white px-3 py-1.5 rounded-lg shadow-sm hover:bg-emerald-800 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Mentor</span>
              </a>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-stone-50 border-t border-stone-200 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
          >
            I Understand and Agree
          </button>
        </div>
      </div>
    </div>
  );
};
