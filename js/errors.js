/** Friendly site error banner + resource failure hooks. */

export function initErrors() {
  const siteError = document.getElementById("site-error");
  const siteErrorMessage = siteError?.querySelector("[data-site-error-message]");

  const showSiteError = (message) => {
    if (!siteError) return;
    if (siteErrorMessage && message) siteErrorMessage.textContent = message;
    siteError.hidden = false;
  };

  const hideSiteError = () => {
    if (siteError) siteError.hidden = true;
  };

  siteError
    ?.querySelector("[data-site-error-dismiss]")
    ?.addEventListener("click", hideSiteError);

  window.addEventListener("error", (event) => {
    if (event.target && event.target !== window) {
      const tag = event.target.tagName;
      if (tag === "SCRIPT" || tag === "LINK") {
        showSiteError("A page resource failed to load. You can reload or call to book.");
      }
      return;
    }
    showSiteError("Something went wrong on this page. You can reload or call to book.");
  });

  window.addEventListener("unhandledrejection", () => {
    showSiteError("Something went wrong on this page. You can reload or call to book.");
  });
}
