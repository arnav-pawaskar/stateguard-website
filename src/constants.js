/* The site's own origin. There is no custom domain yet: stateguard.dev belongs
   to an unrelated project, so never point canonical / og:url there. If a custom
   domain is added, change it here, in index.html, and in public/robots.txt
   (the sitemap is generated from this value at build time). */
export const SITE_URL = 'https://stateguard.vercel.app';

export const GITHUB_URL = 'https://github.com/dood1ebyte/stateguard';
export const ISSUES_URL = `${GITHUB_URL}/issues`;
export const DISCUSSIONS_URL = `${GITHUB_URL}/discussions`;
export const FIELD_REPORT_URL = `${GITHUB_URL}/issues/new?template=field-report.yml`;
export const CHANGELOG_URL = `${GITHUB_URL}/blob/main/CHANGELOG.md`;
export const LICENSE_URL = `${GITHUB_URL}/blob/main/LICENSE`;

const BLOB = `${GITHUB_URL}/blob/main`;
export const README_URL = `${GITHUB_URL}#readme`;
export const readmeSection = (anchor) => `${BLOB}/README.md#${anchor}`;
export const repoDoc = (path) => `${BLOB}/${path}`;

export const ONBOARDING_URL = repoDoc('docs/runtime/ONBOARDING.md');
export const COMPAT_MATRIX_URL = repoDoc('docs/runtime/COMPATIBILITY_MATRIX.md');
export const PHASE2_REPORT_URL = repoDoc('docs/runtime/PHASE2_COMPLETION_REPORT.md');
export const UV_URL = 'https://docs.astral.sh/uv/';

export const DOCS_PATH = '/docs';
export const SUGGEST_PATH = '/suggest';

/* The old Google Form. Kept only as a secondary "Prefer a form?" link on
   /suggest; the field-report issue template is the primary channel. */
export const SUGGEST_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSf-Bs_hC7trxPATPgjE9OYcYUmtjvK8oC43SEYG_cm6596WIA/viewform';
