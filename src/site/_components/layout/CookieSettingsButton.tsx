
/** Footer link that re-opens the cookie consent banner. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("consent:reopen"))}
      className="transition-colors hover:text-paper"
    >
      Cookies
    </button>
  );
}
