import { getDictionary, type Lang } from "@/lib/i18n";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-brand">{t.nav.brandName}</p>
        <div className="footer-meta">
          <p className="footer-role">{t.footer.role}</p>
          <p className="footer-copy">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
