import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCookieConsent } from "@/hooks/useCookieConsent";
import { common } from "@/content/common";
import { useLanguage } from "@/lib/i18n";

const CookiePanel = () => {
  const { preferences, hasMadeChoice, savePreferences, acceptAll, rejectAll, closeSettings } = useCookieConsent();
  const { language, path } = useLanguage();
  const t = common[language].cookies;
  const [selection, setSelection] = useState(preferences);
  const [showPreferences, setShowPreferences] = useState(hasMadeChoice);
  const preferencesId = useId();

  useEffect(() => { setSelection(preferences); }, [preferences]);

  return (
    <section aria-labelledby="cookies-title" aria-describedby="cookies-summary"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[60] mx-auto max-h-[85dvh] max-w-4xl overflow-y-auto rounded-2xl border border-border bg-card px-4 py-3 shadow-[0_8px_32px_-8px_rgba(15,23,42,0.3)] sm:inset-x-5 sm:px-5 sm:py-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <div>
          <h2 id="cookies-title" className="text-base font-semibold text-foreground">Cookies</h2>
          <p id="cookies-summary" className="mt-1 text-sm leading-5 text-muted-foreground">
            {t.summary}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 text-sm">
            <Button type="button" variant="link" className="h-9 px-0 underline underline-offset-4"
              aria-expanded={showPreferences} aria-controls={preferencesId}
              onClick={() => setShowPreferences(open => !open)}>
              {showPreferences ? t.hideSettings : t.settings}
            </Button>
            <Link to={path("privacy")} className="inline-flex min-h-9 items-center rounded-sm text-muted-foreground underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{t.about}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 md:shrink-0">
          <Button type="button" className="h-11 px-2 text-xs sm:px-4 sm:text-sm" onClick={rejectAll}>{t.reject}</Button>
          <Button type="button" className="h-11 px-2 text-xs sm:px-4 sm:text-sm" onClick={acceptAll}>{t.accept}</Button>
        </div>
      </div>
      <div id={preferencesId} hidden={!showPreferences} className="mt-3 border-t border-border pt-3">
        <fieldset className="grid gap-2 sm:grid-cols-2">
          <legend className="sr-only">{t.optional}</legend>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-muted/60 p-3 text-sm">
            <input type="checkbox" checked={selection.analytics}
              onChange={event => setSelection(current => ({ ...current, analytics: event.target.checked }))}
              className="mt-0.5 size-4 shrink-0 accent-primary" />
            <span><strong>{t.analytics}</strong><span className="mt-0.5 block text-muted-foreground">
              {t.analyticsText}</span></span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-muted/60 p-3 text-sm">
            <input type="checkbox" checked={selection.marketing}
              onChange={event => setSelection(current => ({ ...current, marketing: event.target.checked }))}
              className="mt-0.5 size-4 shrink-0 accent-primary" />
            <span><strong>{t.marketing}</strong><span className="mt-0.5 block text-muted-foreground">
              {t.marketingText}</span></span>
          </label>
        </fieldset>
        <div className="mt-3 flex justify-end gap-2">
          {hasMadeChoice && <Button type="button" variant="ghost" onClick={closeSettings}>{t.close}</Button>}
          <Button type="button" variant="outline" onClick={() => savePreferences(selection)}>{t.save}</Button>
        </div>
      </div>
    </section>
  );
};

const CookieBanner = () => {
  const { settingsOpen } = useCookieConsent();
  return settingsOpen ? <CookiePanel /> : null;
};

export default CookieBanner;
