
import React from 'react';
import { Certification } from '../types';
import CertificationImage from './CertificationImage';

interface CertPreviewModalProps {
  cert: Certification;
  onClose: () => void;
}

const CertPreviewModal: React.FC<CertPreviewModalProps> = ({ cert, onClose }) => {
  const hasLink = cert.credentialUrl && cert.credentialUrl !== '#';

  return (
    <div
      className="fixed inset-0 z-[250] flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-2xl"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl glass rounded-[3rem] shadow-2xl relative overflow-hidden border border-white/10 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close certification preview"
          className="absolute top-8 right-8 z-50 p-4 bg-black/50 hover:bg-white/10 rounded-full text-white backdrop-blur-md border border-white/10 transition-all"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Hero Banner */}
          <div className="relative w-full overflow-hidden bg-gray-900" style={{ height: '42vh' }}>
            <CertificationImage cert={cert} mediaClassName="p-4" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/10 to-transparent"></div>

            {/* Title overlay */}
            <div className="absolute bottom-10 left-10 right-20">
              <span className="text-[9px] font-black uppercase tracking-[0.5em] text-blue-400 mb-3 block">
                Certification
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white tracking-tighter leading-tight">
                {cert.title}
              </h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12 grid md:grid-cols-12 gap-10">
            {/* Left: details */}
            <div className="md:col-span-8 space-y-8">
              <div>
                <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.4em] mb-3">
                  About this Credential
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  This credential was issued by <span className="text-white font-semibold">{cert.issuer}</span> and
                  validates expertise in the subject area. It demonstrates a commitment to professional development
                  and industry-recognised standards in data analytics.
                </p>
              </div>

              <div className="h-px bg-white/5"></div>

              <div className="flex flex-wrap gap-4">
                <div className="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl">
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">Issued by</p>
                  <p className="text-white text-sm font-bold">{cert.issuer}</p>
                </div>
                <div className="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl">
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">Year</p>
                  <p className="text-blue-400 text-sm font-bold font-mono">{cert.date}</p>
                </div>
              </div>
            </div>

            {/* Right: CTA */}
            <div className="md:col-span-4 flex flex-col justify-start gap-4 md:pl-8 md:border-l border-white/5">
              <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-2">
                <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>

              {hasLink ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-white text-black text-center font-bold text-[10px] uppercase tracking-widest rounded-2xl block hover:bg-blue-500 hover:text-white transition-all shadow-xl"
                >
                  View Credential
                </a>
              ) : (
                <div className="w-full py-4 bg-white/5 border border-white/10 text-gray-600 text-center font-bold text-[10px] uppercase tracking-widest rounded-2xl">
                  No Link Available
                </div>
              )}

              <button
                onClick={onClose}
                className="w-full py-4 bg-white/5 border border-white/10 text-gray-400 text-center font-bold text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertPreviewModal;
