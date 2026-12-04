import React from 'react';
import { useApp } from '../context/AppContext';
import { ImpactCertificate } from '../types';
import { generateCertificatePDF } from '../utils/certificateGenerator';
import { Award, Download, Eye, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

interface CertificatesViewProps {
  onSelectCertificate: (cert: ImpactCertificate) => void;
}

export const CertificatesView: React.FC<CertificatesViewProps> = ({ onSelectCertificate }) => {
  const { currentUser, certificates } = useApp();

  const userCerts = certificates.filter((c) => c.volunteerId === currentUser.id);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 mb-1">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>VERIFIED CIVIC RECOGNITION</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Impact Certificates
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Official proof of participation in neighborhood cleanup and afforestation drives.
          </p>
        </div>

        <div className="text-right">
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-800 tabular-nums">
            {userCerts.length}
          </span>
          <span className="block text-[11px] text-stone-500 uppercase font-semibold">
            Certificates Issued
          </span>
        </div>
      </div>

      {/* Grid of Certificates */}
      {userCerts.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-2xl border border-stone-200 shadow-xs space-y-3">
          <div className="w-12 h-12 mx-auto rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-stone-900">
            No Certificates Yet
          </h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
            Register for an upcoming cleanup or tree-planting drive, attend both the START and END checks with your Area Mentor, and your official verified certificate will appear here!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {userCerts.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200">
                    {cert.verificationCode}
                  </span>
                  <span className="text-stone-400 text-[11px]">
                    Issued {cert.issueDate}
                  </span>
                </div>

                <h3 className="text-base font-bold text-stone-900 leading-snug">
                  {cert.eventTitle}
                </h3>

                <div className="flex items-center gap-3 text-xs text-stone-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-stone-400" />
                    <span>{cert.areaName}, {cert.cityName}</span>
                  </div>
                  <span>·</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-stone-400" />
                    <span>{cert.eventDate}</span>
                  </div>
                </div>

                <div className="pt-2 text-xs text-stone-600 border-t border-stone-100 flex items-center justify-between">
                  <span>Mentor: <strong>{cert.mentorName}</strong></span>
                  <span className="font-bold text-emerald-800 font-mono">+{cert.pointsEarned} Pts</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                  onClick={() => onSelectCertificate(cert)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 border border-stone-300 rounded-lg transition-all flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>
                <button
                  onClick={() => generateCertificatePDF(cert)}
                  className="px-4 py-1.5 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg shadow-xs transition-all flex items-center gap-1.5 active:scale-[0.98]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
