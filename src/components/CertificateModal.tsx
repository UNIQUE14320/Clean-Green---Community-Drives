import React from 'react';
import { ImpactCertificate } from '../types';
import { generateCertificatePDF } from '../utils/certificateGenerator';
import { X, Download, Share2, Award, CheckCircle2, ShieldCheck, Leaf } from 'lucide-react';

interface CertificateModalProps {
  certificate: ImpactCertificate | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !certificate) return null;

  const handleDownload = () => {
    generateCertificatePDF(certificate);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `Clean & Green Impact Certificate - ${certificate.volunteerName}`,
          text: `Proud to have participated in the Clean & Green community drive "${certificate.eventTitle}" in ${certificate.areaName}!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(
        `🌿 Clean & Green Impact Certificate Awarded to ${certificate.volunteerName} for "${certificate.eventTitle}" in ${certificate.areaName}! Verification: ${certificate.verificationCode}`
      );
      alert('Certificate details copied to clipboard for sharing!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 bg-[#0c2217] text-white flex items-center justify-between border-b border-emerald-950">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-white">
                Official Impact Certificate
              </h3>
              <span className="text-[11px] text-emerald-400 font-mono">
                ID: {certificate.verificationCode}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-300 hover:text-white p-1.5 rounded-lg transition-colors hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Visual Body */}
        <div className="p-5 sm:p-8 overflow-y-auto bg-stone-100 flex items-center justify-center">
          <div className="bg-[#FAF9F5] border-4 border-emerald-800 rounded-xl p-6 sm:p-8 shadow-md w-full relative text-center text-stone-800">
            {/* Inner Border */}
            <div className="border border-amber-500/70 p-4 sm:p-6 rounded-lg relative">
              {/* Organization Header */}
              <div className="flex items-center justify-center gap-2 text-emerald-800 font-bold tracking-widest text-xs uppercase mb-1">
                <Leaf className="w-4 h-4 fill-emerald-800" />
                <span>Clean &amp; Green Initiative</span>
              </div>
              <p className="text-[10px] text-stone-500 uppercase tracking-widest mb-4">
                People-Powered Neighborhood Transformation
              </p>

              {/* Title */}
              <h2 className="text-lg sm:text-2xl font-serif font-bold text-stone-900 tracking-tight">
                CERTIFICATE OF ENVIRONMENTAL IMPACT
              </h2>
              <div className="w-24 h-0.5 bg-amber-500 mx-auto my-3" />

              <p className="text-xs text-stone-600">
                This certifies that
              </p>

              {/* Recipient */}
              <h3 className="text-xl sm:text-2xl font-bold text-emerald-900 my-2 tracking-wide font-serif">
                {certificate.volunteerName}
              </h3>

              <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                has actively participated in the neighborhood civic drive and completed two-stage attendance verification at:
              </p>

              {/* Event Name */}
              <div className="my-3 py-2 px-4 bg-emerald-50 rounded-lg border border-emerald-200 inline-block max-w-md">
                <span className="text-xs sm:text-sm font-bold text-emerald-950">
                  "{certificate.eventTitle}"
                </span>
              </div>

              {/* Meta details */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-600 max-w-sm mx-auto my-3 text-left">
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Location</span>
                  <span className="font-semibold text-stone-900">{certificate.areaName}, {certificate.cityName}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Drive Date</span>
                  <span className="font-semibold text-stone-900">{certificate.eventDate}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Impact Points</span>
                  <span className="font-bold text-emerald-800 font-mono tabular-nums">+{certificate.pointsEarned} Pts</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Verification ID</span>
                  <span className="font-mono text-stone-700">{certificate.verificationCode}</span>
                </div>
              </div>

              {/* Signatures & Seal */}
              <div className="pt-4 border-t border-stone-200 grid grid-cols-3 items-center gap-2 mt-4 text-[11px]">
                <div className="text-center">
                  <div className="h-6 flex items-center justify-center font-serif italic text-stone-700">
                    {certificate.mentorName}
                  </div>
                  <div className="border-t border-stone-400 pt-1 text-[10px] text-stone-500">
                    Area Mentor Signature
                  </div>
                </div>

                {/* Circular Seal */}
                <div className="flex justify-center">
                  <div className="w-14 h-14 rounded-full border-2 border-emerald-800 bg-emerald-100 flex flex-col items-center justify-center text-[9px] font-bold text-emerald-900 shadow-inner">
                    <ShieldCheck className="w-4 h-4 text-emerald-800 mb-0.5" />
                    <span>VERIFIED</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="h-6 flex items-center justify-center font-serif text-stone-700 font-semibold text-xs">
                    Civic Board
                  </div>
                  <div className="border-t border-stone-400 pt-1 text-[10px] text-stone-500">
                    {certificate.cityName} Chapter
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-white border-t border-stone-200 flex items-center justify-between gap-3">
          <button
            onClick={handleShare}
            className="px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 border border-stone-300 rounded-xl transition-all flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Certificate</span>
          </button>

          <button
            onClick={handleDownload}
            className="px-5 py-2.5 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-sm transition-all active:scale-[0.98] flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Official PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
