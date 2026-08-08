async function loadLatest() {
  const versionEl = document.getElementById("hero-version");
  const footEl = document.getElementById("foot-version");
  const grid = document.getElementById("download-grid");
  const primary = document.getElementById("btn-primary");

  try {
    const res = await fetch("./downloads/latest.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const versionLabel = data.tag || data.version || "dev";
    versionEl.textContent = `Актуальная сборка ${versionLabel}`;
    footEl.textContent = versionLabel;

    const entries = [];
    const { assets = {} } = data;
    if (assets.windowsSetup) {
      entries.push({
        label: "Windows Installer",
        file: assets.windowsSetup.name,
        href: assets.windowsSetup.url,
      });
    }
    if (assets.windowsZip) {
      entries.push({
        label: "Windows (ZIP)",
        file: assets.windowsZip.name,
        href: assets.windowsZip.url,
      });
    }
    if (assets.macZip) {
      entries.push({
        label: "macOS (ZIP)",
        file: assets.macZip.name,
        href: assets.macZip.url,
      });
    }
    if (assets.linuxDeb) {
      entries.push({
        label: "Linux (.deb)",
        file: assets.linuxDeb.name,
        href: assets.linuxDeb.url,
      });
    }
    if (assets.linuxRpm) {
      entries.push({
        label: "Linux (.rpm)",
        file: assets.linuxRpm.name,
        href: assets.linuxRpm.url,
      });
    }

    if (!entries.length) {
      grid.innerHTML =
        '<p class="muted">Сборка ещё не приложена. Опубликуйте тег <code>v*</code> — CI положит файлы сюда автоматически.</p>';
      return;
    }

    grid.innerHTML = entries
      .map(
        (e) =>
          `<a class="btn" href="${e.href}" download><span>${e.label}</span><small>${e.file}</small></a>`
      )
      .join("");

    primary.href = entries[0].href;
    primary.setAttribute("download", "");
    primary.textContent = `Скачать ${entries[0].label}`;
  } catch {
    versionEl.textContent = "Релиз ещё не опубликован на Pages";
    grid.innerHTML =
      '<p class="muted">Нет <code>downloads/latest.json</code>. После первого tagged pipeline ссылки появятся сами.</p>';
  }
}

loadLatest();
