import React from 'react';
import { ContactSubmission } from '../types';

type InboxView = 'inbox' | 'bin';

interface InboxModalProps {
  messages: ContactSubmission[];
  binnedMessages: ContactSubmission[];
  loading: boolean;
  error: string;
  actingId?: string | null;
  activeView: InboxView;
  onClose: () => void;
  onRefresh: () => void;
  onMoveToBin: (messageId: string) => void;
  onRestore: (messageId: string) => void;
  onDeleteForever: (messageId: string) => void;
  onViewChange: (view: InboxView) => void;
}

const formatTimestamp = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Unknown time';
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const InboxModal: React.FC<InboxModalProps> = ({
  messages,
  binnedMessages,
  loading,
  error,
  actingId,
  activeView,
  onClose,
  onRefresh,
  onMoveToBin,
  onRestore,
  onDeleteForever,
  onViewChange,
}) => {
  const visibleMessages = activeView === 'inbox' ? messages : binnedMessages;
  const title = activeView === 'inbox' ? 'Contact Messages' : 'Binned Messages';
  const emptyTitle = activeView === 'inbox' ? 'Inbox is empty' : 'Bin is empty';
  const emptyBody = activeView === 'inbox'
    ? 'New contact form messages will appear here after someone submits them.'
    : 'Messages moved from the inbox will appear here.';

  return (
    <div className="fixed inset-0 z-[210] flex items-center justify-center px-4 py-8 bg-black/95 backdrop-blur-md">
      <div className="w-full max-w-5xl max-h-[90vh] glass rounded-[2.5rem] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 md:px-10 py-6 border-b border-white/10">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-400">Admin Inbox</p>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-tight">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1">
              <button
                onClick={() => onViewChange('inbox')}
                className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all ${
                  activeView === 'inbox' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Inbox
              </button>
              <button
                onClick={() => onViewChange('bin')}
                className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all ${
                  activeView === 'bin' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Bin
              </button>
            </div>
            <button
              onClick={onRefresh}
              className="px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 border border-blue-500/30 rounded-full hover:bg-blue-600/10 transition-all"
            >
              Refresh
            </button>
            <button
              onClick={onClose}
              className="p-3 text-gray-400 hover:text-white transition-colors bg-white/5 rounded-full border border-white/10"
              aria-label="Close inbox"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 md:p-10 overflow-y-auto max-h-[calc(90vh-100px)]">
          {error && !loading && (
            <div className="mb-6 rounded-[1.5rem] border border-red-500/20 bg-red-500/10 px-5 py-4">
              <p className="text-sm text-red-300">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="py-20 text-center text-gray-400 text-sm">Loading inbox...</div>
          ) : visibleMessages.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-white text-xl font-heading font-bold mb-3">{emptyTitle}</p>
              <p className="text-gray-500 text-sm">{emptyBody}</p>
              <button
                onClick={onRefresh}
                className="mt-6 px-5 py-3 rounded-2xl bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {visibleMessages.map((item) => (
                <article
                  key={item._id}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-xl font-heading font-bold text-white tracking-tight">{item.name}</h3>
                      <a
                        href={`mailto:${item.email}`}
                        className="text-sm text-blue-400 hover:text-white transition-colors underline decoration-white/10 underline-offset-4"
                      >
                        {item.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap justify-end">
                      <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-500">
                        {formatTimestamp(item.createdAt)}
                      </p>
                      <button
                        onClick={() => activeView === 'inbox' ? onMoveToBin(item._id) : onRestore(item._id)}
                        disabled={actingId === item._id}
                        className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                          activeView === 'inbox'
                            ? 'border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white'
                            : 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white'
                        }`}
                      >
                        {actingId === item._id ? 'Working' : activeView === 'inbox' ? 'Move to Bin' : 'Restore'}
                      </button>
                      {activeView === 'bin' && (
                        <button
                          onClick={() => onDeleteForever(item._id)}
                          disabled={actingId === item._id}
                          className="px-4 py-2 rounded-full border border-red-500/20 bg-red-500/10 text-[10px] font-black uppercase tracking-[0.3em] text-red-400 hover:bg-red-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {actingId === item._id ? 'Working' : 'Delete Forever'}
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm md:text-base leading-7 text-gray-300 whitespace-pre-wrap">
                    {item.message}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InboxModal;
