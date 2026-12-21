(() => {
  const api = "https://api.github.com/repos/antomwangi998/UniVibe/releases/latest";
  const fallback = "https://github.com/antomwangi998/UniVibe/releases/latest";
  const button = document.querySelector("#download-apk");
  const version = document.querySelector("#release-version");
  const size = document.querySelector("#release-size");
  const status = document.querySelector("#release-status");
  const releaseLink = document.querySelector("#release-page");
  const formatSize = bytes => {
    if (!Number.isFinite(bytes)) return "Not listed";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };
  fetch(api, {headers:{Accept:"application/vnd.github+json"}})
    .then(response => { if (!response.ok) throw new Error("Release lookup unavailable"); return response.json(); })
    .then(release => {
      const apk = (release.assets || []).find(asset => asset.name.toLowerCase().endsWith(".apk"));
      version.textContent = release.tag_name || release.name || "Latest release";
      releaseLink.href = release.html_url || fallback;
      if (apk && apk.browser_download_url) {
        button.href = apk.browser_download_url;
        button.textContent = "Download " + apk.name + " ↓";
        size.textContent = formatSize(apk.size);
        status.textContent = "Published " + new Date(release.published_at).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}) + " · APK ready";
      } else {
        button.href = release.html_url || fallback;
        size.textContent = "Open release page";
        status.textContent = "Open the release page and choose the APK asset.";
      }
    })
    .catch(() => {
      version.textContent = "Latest published release";
      size.textContent = "See GitHub release";
      status.textContent = "Live version details could not load. The official release page is still available.";
      button.href = fallback;
      releaseLink.href = fallback;
    });
})();