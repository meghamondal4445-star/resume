import { Printer } from 'lucide-react';
import { profile } from '../../data/profile';
import { ModalShell } from './ModalShell';

export interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="cv-modal-title"
      title={profile.name}
      subtitle={profile.role}
      caption={profile.affiliation}
      closeLabel="Close academic CV summary"
      printFriendly
      headerActions={
        <button
          type="button"
          onClick={() => window.print()}
          aria-label="Print academic CV summary"
          title="Print academic CV summary"
          className="cursor-pointer rounded-lg p-2 text-ink-muted transition-colors duration-200 hover:bg-parchment hover:text-ink"
        >
          <Printer className="h-5 w-5" aria-hidden="true" />
        </button>
      }
    >
              <section aria-labelledby="cv-contact-heading">
                <h3
                  id="cv-contact-heading"
                  className="font-serif type-body font-medium text-forest"
                >
                  Contact and identifiers
                </h3>
                <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {profile.emails.map((email) => (
                    <div key={email.address}>
                      <dt className="type-sm text-ink-muted">{email.label}</dt>
                      <dd className="mt-0.5 type-sm font-medium text-ink">
                        <a
                          href={`mailto:${email.address}`}
                          className="transition-colors duration-200 hover:text-forest"
                        >
                          {email.address}
                        </a>
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt className="type-sm text-ink-muted">ORCID iD</dt>
                    <dd className="mt-0.5 type-sm font-medium text-ink tabular-nums">
                      <a
                        href={profile.orcid.url}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors duration-200 hover:text-forest"
                      >
                        {profile.orcid.id}
                      </a>
                    </dd>
                  </div>
                </dl>
              </section>

              <section
                aria-labelledby="cv-education-heading"
                className="border-t hairline-divider pt-6"
              >
                <h3
                  id="cv-education-heading"
                  className="font-serif type-body font-medium text-forest"
                >
                  Education
                </h3>
                <div className="mt-4 space-y-5">
                  {profile.education.map((entry) => (
                    <div
                      key={entry.id}
                      className="grid grid-cols-1 gap-1 md:grid-cols-12 md:gap-4"
                    >
                      <div className="md:col-span-9">
                        <p className="type-body font-medium text-ink">
                          {entry.degree}
                        </p>
                        <p className="type-sm text-ink-muted">
                          {entry.institution}, {entry.location}
                        </p>
                        <p className="mt-1 type-sm text-ink-muted">
                          {entry.summary}
                        </p>
                      </div>
                      <div className="md:col-span-3 md:text-right">
                        <p className="type-sm font-medium text-ink tabular-nums">
                          {entry.period}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section
                aria-labelledby="cv-research-heading"
                className="border-t hairline-divider pt-6"
              >
                <h3
                  id="cv-research-heading"
                  className="font-serif type-body font-medium text-forest"
                >
                  Research and manuscript
                </h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="type-body font-medium text-ink">
                      {profile.manuscript.title}
                    </p>
                    <p className="mt-1 type-sm text-ink-muted tabular-nums">
                      {profile.manuscript.status} to{' '}
                      {profile.manuscript.journal},{' '}
                      {profile.manuscript.submittedDate} (Manuscript ID{' '}
                      {profile.manuscript.manuscriptId})
                    </p>
                    <p className="mt-1 type-sm text-ink-muted">
                      Supervisor: {profile.manuscript.supervisor},{' '}
                      {profile.manuscript.institution}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                    {profile.researchPillars.map((pillar) => (
                      <div key={pillar.id}>
                        <p className="type-sm font-medium text-ink">
                          {pillar.title}
                        </p>
                        <p className="mt-1 type-sm text-ink-muted">
                          {pillar.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section
                aria-labelledby="cv-qualifications-heading"
                className="border-t hairline-divider pt-6"
              >
                <h3
                  id="cv-qualifications-heading"
                  className="font-serif type-body font-medium text-forest"
                >
                  National qualifications
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <p className="type-body font-medium text-ink">
                      {profile.qualifications.ugcNetSummary.headline}
                    </p>
                    <p className="mt-0.5 type-sm text-ink-muted">
                      {profile.qualifications.ugcNetSummary.subject}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {profile.qualifications.ugcNetSummary.attempts.map(
                        (attempt) => (
                          <li
                            key={attempt.session}
                            className="flex items-baseline justify-between gap-4 border-b hairline-divider pb-1.5 type-sm tabular-nums"
                          >
                            <span className="text-ink">
                              {attempt.session}: {attempt.qualification}
                            </span>
                            <span className="shrink-0 font-medium text-ink">
                              {attempt.marks} ({attempt.percentile} percentile)
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>

                  <div>
                    <p className="type-body font-medium text-ink">
                      {profile.qualifications.icarSummary.headline}
                    </p>
                    <p className="mt-0.5 type-sm text-ink-muted">
                      Subject: {profile.qualifications.icarSummary.subject}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {profile.qualifications.icarSummary.attempts.map(
                        (attempt) => (
                          <li
                            key={attempt.year}
                            className="border-b hairline-divider pb-1.5 type-sm tabular-nums"
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-medium text-ink">
                                {attempt.year}
                              </span>
                              <span className="font-medium text-ink">
                                {attempt.score}
                              </span>
                            </div>
                            <p className="mt-0.5 type-sm text-ink-muted">
                              {attempt.rankNote}
                            </p>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>
              </section>

              <section
                aria-labelledby="cv-fieldwork-heading"
                className="border-t hairline-divider pt-6"
              >
                <h3
                  id="cv-fieldwork-heading"
                  className="font-serif type-body font-medium text-forest"
                >
                  Fieldwork
                </h3>
                <div className="mt-4 space-y-4">
                  {profile.fieldwork.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 gap-1 md:grid-cols-12 md:gap-4"
                    >
                      <div className="md:col-span-9">
                        <p className="type-body font-medium text-ink">
                          {item.program}
                        </p>
                        <p className="type-sm text-ink-muted">{item.site}</p>
                        <p className="mt-1 type-sm text-ink-muted">
                          {item.summary}
                        </p>
                      </div>
                      <div className="md:col-span-3 md:text-right">
                        <p className="type-sm font-medium text-ink tabular-nums">
                          {item.duration}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section
                aria-labelledby="cv-competencies-heading"
                className="border-t hairline-divider pt-6"
              >
                <h3
                  id="cv-competencies-heading"
                  className="font-serif type-body font-medium text-forest"
                >
                  Competencies
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {profile.competencies.map((group) => (
                    <div key={group.title}>
                      <p className="type-sm font-medium text-ink">
                        {group.title}
                      </p>
                      <dl className="mt-2 space-y-2">
                        {group.items.map((item) => (
                          <div key={item.name}>
                            <dt className="type-sm font-medium text-ink">
                              {item.name}
                            </dt>
                            <dd className="type-sm text-ink-muted">
                              {item.context}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
    </ModalShell>
  );
}

export default CvModal;
