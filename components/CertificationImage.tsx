import React from 'react';
import { Certification } from '../types';

type CertificationImageProps = {
  cert: Pick<Certification, 'title' | 'issuer' | 'date' | 'badgeUrl'>;
  className?: string;
  mediaClassName?: string;
};

const CertificationFallback: React.FC<{
  cert: CertificationImageProps['cert'];
  mediaClassName?: string;
}> = ({ cert, mediaClassName = '' }) => (
  <div
    className={`h-full w-full p-5 text-slate-950 ${mediaClassName}`}
    style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #dbeafe 52%, #bfdbfe 100%)' }}
  >
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-500/25 bg-white/75 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.8)]">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/10 blur-2xl" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-[8px] font-black uppercase tracking-[0.45em] text-blue-700">
            Certificate
          </p>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">
            {cert.date || 'Issued'}
          </p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-500/25 bg-blue-600/10 text-blue-700">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12l2 2 4-4" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        </div>
      </div>

      <div className="relative">
        <h4
          className="text-base font-black leading-tight text-slate-950"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {cert.title || 'Certification'}
        </h4>
        <p className="mt-3 truncate text-[9px] font-black uppercase tracking-[0.35em] text-blue-700">
          {cert.issuer || 'Issuing Organization'}
        </p>
        <div className="mt-4 h-1.5 w-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-slate-300" />
      </div>
    </div>
  </div>
);

const CertificationImage: React.FC<CertificationImageProps> = ({
  cert,
  className = 'absolute inset-0',
  mediaClassName = '',
}) => {
  const [imageFailed, setImageFailed] = React.useState(false);
  const imageUrl = cert.badgeUrl?.trim();

  React.useEffect(() => {
    setImageFailed(false);
  }, [imageUrl]);

  return (
    <div className={`overflow-hidden bg-slate-950 ${className}`}>
      {imageUrl && !imageFailed ? (
        <img
          src={imageUrl}
          alt={cert.title || 'Certification'}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className={`h-full w-full object-contain ${mediaClassName}`}
        />
      ) : (
        <CertificationFallback cert={cert} mediaClassName={mediaClassName} />
      )}
    </div>
  );
};

export default CertificationImage;
