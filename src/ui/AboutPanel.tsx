import { ExternalLink, Mail, MessageSquare, ShieldCheck, TriangleAlert } from "lucide-react";
import pkg from "../../package.json" with { type: "json" };
import { Logo } from "./Logo";
import { Section } from "./primitives";
import { useAegis } from "./store";

const CONTACT = "contact@ordreth.com";
const WEBSITE = "https://ordreth.com/apps/aegis/";
const SOURCE = "https://github.com/ordreth/aegis-blocker";
const ISSUES = `${SOURCE}/issues`;

const linkClass = "text-primary inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline";

export function AboutPanel() {
  const { t } = useAegis();
  return (
    <div className="grid gap-5">
      <Section>
        <div className="flex items-center gap-4">
          <Logo size={56} />
          <div>
            <h2 className="text-lg font-semibold">{t("app_name")}</h2>
            <p className="text-muted-foreground text-sm">
              {t("tagline")} · {t("about_version", { v: pkg.version })}
            </p>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              <a className={linkClass} href={WEBSITE} target="_blank" rel="noopener noreferrer">
                {t("about_website")} <ExternalLink className="size-3" />
              </a>
              <a className={linkClass} href={SOURCE} target="_blank" rel="noopener noreferrer">
                {t("about_source")} <ExternalLink className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </Section>
      <Section
        title={
          <span className="flex items-center gap-2">
            <MessageSquare className="text-primary size-4" />
            {t("about_feedback_title")}
          </span>
        }
        desc={t("about_feedback")}
      >
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <a
            className={linkClass}
            href={`mailto:${CONTACT}?subject=${encodeURIComponent(`Aegis Blocker ${pkg.version}`)}`}
          >
            <Mail className="size-3.5" /> {t("about_feedback_email")}
          </a>
          <a className={linkClass} href={ISSUES} target="_blank" rel="noopener noreferrer">
            {t("about_feedback_issue")} <ExternalLink className="size-3" />
          </a>
        </div>
      </Section>
      <Section
        title={
          <span className="flex items-center gap-2">
            <ShieldCheck className="text-primary size-4" />
            {t("about_privacy_title")}
          </span>
        }
        desc={t("about_privacy")}
      >
        {null}
      </Section>
      <Section
        title={
          <span className="flex items-center gap-2">
            <TriangleAlert className="size-4 text-amber-500" />
            {t("about_limits_title")}
          </span>
        }
        desc={t("about_limits")}
      >
        {null}
      </Section>
    </div>
  );
}
