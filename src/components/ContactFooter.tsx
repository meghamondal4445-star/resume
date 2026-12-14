import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { CopyButton } from './ui/CopyButton';
import { FooterBotanicalLayer } from './ui/FooterBotanicalLayer';
import { MagneticButton } from './ui/magnetic-button';

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="bg-forest-footer relative overflow-hidden py-24 text-[#f7f5f0] md:py-28"
    >
      <FooterBotanicalLayer />
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="type-section-heading" style={{ color: '#f7f5f0' }}>
              Get in touch
            </h2>
            <p className="type-body mt-4 text-[rgba(247,245,240,0.76)]">
              Open to academic correspondence, agronomy research collaborations, and doctoral
              seminar invitations.
            </p>

            <div className="mt-8 space-y-3">
              <div className="type-sm flex items-start gap-2.5 text-[rgba(247,245,240,0.76)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>

              <p className="type-sm text-[rgba(247,245,240,0.76)]">{profile.creativeNote}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[rgba(247,245,240,0.14)] border-t border-b border-[rgba(247,245,240,0.14)]">
              {profile.emails.map((email) => (
                <div
                  key={email.address}
                  className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="type-sm text-[rgba(247,245,240,0.76)]">{email.label}</p>
                    <a
                      href={`mailto:${email.address}`}
                      className="type-body mt-1 inline-flex items-center gap-2 break-all font-medium text-[#f7f5f0] underline decoration-[rgba(247,245,240,0.28)] underline-offset-4 transition-opacity duration-200 hover:opacity-85 focus-visible:outline-[#f7f5f0]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[rgba(247,245,240,0.76)]" aria-hidden="true" />
                      <span>{email.address}</span>
                    </a>
                  </div>

                  <div className="shrink-0">
                    <MagneticButton>
                      <CopyButton value={email.address} label={email.label} variant="dark" />
                    </MagneticButton>
                  </div>
                </div>
              ))}

              <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="type-sm text-[rgba(247,245,240,0.76)]">ORCID record</p>
                  <a
                    href={profile.orcid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-body tabular-nums mt-1 inline-flex items-center gap-1.5 font-medium text-[#f7f5f0] underline decoration-[rgba(247,245,240,0.28)] underline-offset-4 transition-opacity duration-200 hover:opacity-85 focus-visible:outline-[#f7f5f0]"
                  >
                    <span>{profile.orcid.id}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="shrink-0">
                  <MagneticButton>
                    <CopyButton value={profile.orcid.id} label="ORCID iD" variant="dark" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-[rgba(247,245,240,0.14)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-sm font-medium text-[#f7f5f0]">{profile.name}</p>
          <p className="type-sm text-[rgba(247,245,240,0.76)]">
            {profile.role}, {profile.affiliation}
          </p>
        </div>
      </div>
    </footer>
  );
}
