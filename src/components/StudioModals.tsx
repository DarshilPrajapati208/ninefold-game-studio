import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Download, X } from 'lucide-react';
import {
  FOOTER_COPY,
  GAMES,
  IN_DEVELOPMENT,
  ROLE_OPENINGS,
  STUDIO_META,
} from '../data/studio';
import {
  validateQuestionForm,
  validateRoleApplication,
} from '../utils/studioLogic';

export type ActiveModal = 'press-kit' | 'roles' | 'question' | null;

interface StudioModalsProps {
  activeModal: ActiveModal;
  onClose: () => void;
  onSwitchModal: (modal: ActiveModal) => void;
}

export function StudioModals({
  activeModal,
  onClose,
  onSwitchModal,
}: StudioModalsProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Roles application state
  const [selectedRoleId, setSelectedRoleId] = useState(ROLE_OPENINGS[0].id);
  const [appName, setAppName] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appPortfolio, setAppPortfolio] = useState('');
  const [appNote, setAppNote] = useState('');
  const [appErrors, setAppErrors] = useState<
    Partial<Record<'name' | 'email' | 'portfolioUrl' | 'note', string>>
  >({});
  const [appSubmitted, setAppSubmitted] = useState(false);

  // Question form state
  const [qName, setQName] = useState('');
  const [qEmail, setQEmail] = useState('');
  const [qMessage, setQMessage] = useState('');
  const [qErrors, setQErrors] = useState<
    Partial<Record<'name' | 'email' | 'message', string>>
  >({});
  const [qSubmitted, setQSubmitted] = useState(false);

  useEffect(() => {
    if (!activeModal) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) {
    return null;
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOOTER_COPY.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDownloadFactSheet = () => {
    const content = [
      'NINEFOLD',
      STUDIO_META,
      FOOTER_COPY.address,
      `Contact: ${FOOTER_COPY.email}`,
      '',
      'RELEASED GAMES',
      ...GAMES.map((g) => `${g.title} (${g.meta}): ${g.description}`),
      '',
      'IN DEVELOPMENT',
      `${IN_DEVELOPMENT.meta}: ${IN_DEVELOPMENT.statement}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'ninefold_press_sheet.txt';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleApplicationSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateRoleApplication({
      name: appName,
      email: appEmail,
      portfolioUrl: appPortfolio,
      note: appNote,
    });
    if (!result.valid) {
      setAppErrors(result.errors);
      return;
    }
    setAppErrors({});
    setAppSubmitted(true);
  };

  const handleQuestionSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateQuestionForm({
      name: qName,
      email: qEmail,
      message: qMessage,
    });
    if (!result.valid) {
      setQErrors(result.errors);
      return;
    }
    setQErrors({});
    setQSubmitted(true);
  };

  const selectedRole =
    ROLE_OPENINGS.find((r) => r.id === selectedRoleId) ?? ROLE_OPENINGS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#131417]/85 p-4 md:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-6 text-[var(--paper)] md:p-10">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
              {activeModal === 'press-kit'
                ? 'PRESS MATERIALS'
                : activeModal === 'roles'
                  ? 'BRISTOL STUDIO OPENINGS'
                  : 'DIRECT STUDIO NOTE'}
            </p>
            <h2
              id="modal-title"
              className="font-display mt-2 text-[26px] md:text-[32px] font-bold uppercase leading-[1.05] tracking-[-0.03em]"
            >
              {activeModal === 'press-kit'
                ? 'Press kit'
                : activeModal === 'roles'
                  ? 'Open roles'
                  : 'Ask a question first'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--paper)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {activeModal === 'press-kit' && (
          <div className="mt-6 space-y-6">
            <p className="font-sans-body text-[16px] font-light leading-[1.6] text-[var(--paper)]/90">
              Ninefold is an eleven person independent studio based on Jamaica Street in Bristol. We release one game at a time and publish our own work.
            </p>

            <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {GAMES.map((game) => (
                <div
                  key={game.id}
                  className="flex flex-col gap-1 py-4 md:flex-row md:items-baseline md:justify-between"
                >
                  <span className="font-display text-[16px] font-bold uppercase">
                    {game.title}
                  </span>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                    {game.meta}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadFactSheet}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--on-accent)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download fact sheet</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2 font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--paper)] hover:border-[var(--accent)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Copied {FOOTER_COPY.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy {FOOTER_COPY.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {activeModal === 'roles' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              {ROLE_OPENINGS.map((role) => {
                const active = role.id === selectedRole.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setSelectedRoleId(role.id);
                      setAppSubmitted(false);
                    }}
                    className={`min-h-[40px] rounded-full px-4 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--on-accent)] font-medium'
                        : 'border border-[var(--line)] text-[var(--paper)] hover:border-[var(--paper)]/40'
                    }`}
                  >
                    {role.title}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-b border-[var(--line)] py-5 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[22px] font-bold">
                  {selectedRole.title}
                </h3>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                  {selectedRole.compensation}
                </span>
              </div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                {selectedRole.schedule}
              </p>
              <p className="font-sans-body text-[15px] font-light leading-[1.6] text-[var(--paper)]/90">
                {selectedRole.summary}
              </p>
              <ul className="space-y-2 pt-1">
                {selectedRole.details.map((line) => (
                  <li
                    key={line}
                    className="font-sans-body text-[14px] font-light leading-[1.55] text-[var(--muted)]"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {appSubmitted ? (
              <div className="rounded-[8px] border border-[var(--accent)] p-5 space-y-2">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                  APPLICATION RECEIVED
                </p>
                <p className="font-sans-body text-[15px] font-light text-[var(--paper)]">
                  Thank you, {appName}. Toby and Daniel read every application in Bristol and reply within five working days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
                    >
                      Your name
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      value={appName}
                      onChange={(e) => setAppName(e.target.value)}
                      className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-[var(--paper)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {appErrors.name && (
                      <p className="font-mono-meta mt-1 text-[11px] text-[var(--accent)]">
                        {appErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="apply-email"
                      className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
                    >
                      Email address
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      value={appEmail}
                      onChange={(e) => setAppEmail(e.target.value)}
                      className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-[var(--paper)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {appErrors.email && (
                      <p className="font-mono-meta mt-1 text-[11px] text-[var(--accent)]">
                        {appErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-portfolio"
                    className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
                  >
                    Portfolio or repository link
                  </label>
                  <input
                    id="apply-portfolio"
                    type="url"
                    placeholder="https://example.com"
                    value={appPortfolio}
                    onChange={(e) => setAppPortfolio(e.target.value)}
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-[var(--paper)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                  />
                  {appErrors.portfolioUrl && (
                    <p className="font-mono-meta mt-1 text-[11px] text-[var(--accent)]">
                      {appErrors.portfolioUrl}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apply-note"
                    className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
                  >
                    Short note
                  </label>
                  <textarea
                    id="apply-note"
                    rows={3}
                    value={appNote}
                    onChange={(e) => setAppNote(e.target.value)}
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-[var(--paper)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {appErrors.note && (
                    <p className="font-mono-meta mt-1 text-[11px] text-[var(--accent)]">
                      {appErrors.note}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--on-accent)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send application</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchModal('question')}
                    className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] hover:text-[var(--paper)] cursor-pointer"
                  >
                    Ask a question first
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {activeModal === 'question' && (
          <div className="mt-6 space-y-5">
            <p className="font-sans-body text-[15px] font-light leading-[1.6] text-[var(--paper)]/85">
              Unsure about studio days, relocation, or the stack? Ask Toby and Daniel directly before applying.
            </p>

            {qSubmitted ? (
              <div className="rounded-[8px] border border-[var(--accent)] p-5 space-y-2">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                  QUESTION SENT
                </p>
                <p className="font-sans-body text-[15px] font-light text-[var(--paper)]">
                  We received your note, {qName}. Expect a direct reply at {qEmail} within two studio days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuestionSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="question-name"
                      className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
                    >
                      Your name
                    </label>
                    <input
                      id="question-name"
                      type="text"
                      value={qName}
                      onChange={(e) => setQName(e.target.value)}
                      className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-[var(--paper)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {qErrors.name && (
                      <p className="font-mono-meta mt-1 text-[11px] text-[var(--accent)]">
                        {qErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="question-email"
                      className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
                    >
                      Email address
                    </label>
                    <input
                      id="question-email"
                      type="email"
                      value={qEmail}
                      onChange={(e) => setQEmail(e.target.value)}
                      className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-[var(--paper)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {qErrors.email && (
                      <p className="font-mono-meta mt-1 text-[11px] text-[var(--accent)]">
                        {qErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="question-message"
                    className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
                  >
                    Your question
                  </label>
                  <textarea
                    id="question-message"
                    rows={4}
                    value={qMessage}
                    onChange={(e) => setQMessage(e.target.value)}
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-[var(--paper)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {qErrors.message && (
                    <p className="font-mono-meta mt-1 text-[11px] text-[var(--accent)]">
                      {qErrors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--on-accent)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send question</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchModal('roles')}
                    className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] hover:text-[var(--paper)] cursor-pointer"
                  >
                    See both roles
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
