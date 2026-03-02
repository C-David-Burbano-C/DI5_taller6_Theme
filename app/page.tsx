"use client";

import { useEffect, useState } from "react";

type Theme = "auto" | "light" | "dark";

interface Settings {
  language: string;
  theme: Theme;
  accentColor: string;
  reduceMotion: boolean;
  autoPlay: boolean;
  highQualityPhoto: boolean;
}

const DEFAULT_SETTINGS: Settings = {
  language: "english",
  theme: "light",
  accentColor: "#9333ea",
  reduceMotion: true,
  autoPlay: true,
  highQualityPhoto: false,
};

const LANGUAGES = [
  { value: "english", label: "English" },
  { value: "spanish", label: "Español" },
  { value: "french", label: "Français" },
  { value: "german", label: "Deutsch" },
  { value: "portuguese", label: "Português" },
];

const ACCENT_COLORS = [
  { name: "red",    value: "#f87171" },
  { name: "yellow", value: "#facc15" },
  { name: "green",  value: "#4ade80" },
  { name: "blue",   value: "#3b82f6" },
  { name: "pink",   value: "#f472b6" },
];

const THEME_OPTIONS: { key: Theme; label: string }[] = [
  { key: "auto",  label: "Auto"  },
  { key: "light", label: "Light" },
  { key: "dark",  label: "Dark"  },
];

export default function Home() {
  const [saved, setSaved]       = useState<Settings>(DEFAULT_SETTINGS);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [saved_toast, setToast] = useState(false);

  // Resolve effective dark mode
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(mq.matches);
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isDark =
    settings.theme === "dark" ||
    (settings.theme === "auto" && systemDark);

  const accent = settings.accentColor;

  // ── Dynamic theme tokens ───────────────────────────────────────────────────
  const pageBg      = isDark ? "bg-gray-800"   : "bg-gray-100";
  const cardBg      = isDark ? "bg-gray-900"   : "bg-white";
  const border      = isDark ? "border-gray-700" : "border-gray-200";
  const title       = isDark ? "text-gray-100" : "text-gray-800";
  const label       = isDark ? "text-gray-200" : "text-gray-700";
  const sub         = isDark ? "text-gray-400" : "text-gray-500";
  const selectClass = isDark
    ? "bg-gray-800 text-gray-200 border-gray-600"
    : "bg-white text-gray-600 border-gray-300";
  const cancelClass = isDark
    ? "border-gray-600 text-gray-300 hover:bg-gray-700"
    : "border-gray-300 text-gray-600 hover:bg-gray-50";

  // ── Helpers ────────────────────────────────────────────────────────────────
  const update = (patch: Partial<Settings>) =>
    setSettings((prev) => ({ ...prev, ...patch }));

  const handleSave = () => {
    setSaved({ ...settings });
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  const handleCancel = () => setSettings({ ...saved });
  const handleReset  = () => setSettings({ ...DEFAULT_SETTINGS });

  const hasChanges = JSON.stringify(settings) !== JSON.stringify(saved);

  return (
    <div
      className={`flex min-h-screen items-center justify-center ${pageBg} p-4 transition-colors duration-300`}
    >
      {/* ── Toast notification ── */}
      <div
        className={`fixed top-4 right-4 z-50 flex items-center gap-2 rounded-xl px-4 py-2 text-sm text-white shadow-lg transition-all duration-300 ${
          saved_toast ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        style={{ backgroundColor: accent }}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        Preferences saved!
      </div>

      <section
        className={`w-full max-w-md rounded-2xl ${cardBg} p-6 shadow-lg transition-colors duration-300`}
      >
        {/* ── Title ── */}
        <header className="mb-6 space-y-1">
          <h1 className={`text-xl font-semibold ${title}`}>Appearance</h1>
          <p className={`text-sm ${sub}`}>
            Set or customize your preferences for the system
          </p>
        </header>

        {/* ── Language ── */}
        <div className={`border-t ${border} pt-4`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`font-medium ${label}`}>Language</p>
              <p className={`text-sm ${sub}`}>Select the language of the platform</p>
            </div>
            <select
              value={settings.language}
              onChange={(e) => update({ language: e.target.value })}
              className={`rounded-lg border px-3 py-1 text-sm transition-colors ${selectClass}`}
              aria-label="Language selector"
            >
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ── Interface theme ── */}
        <div className={`border-t ${border} pt-5`}>
          <p className={`font-medium ${label}`}>Interface theme</p>
          <p className={`mb-3 text-sm ${sub}`}>Customize your application appearance</p>

          <div className="grid grid-cols-3 gap-3 text-center">
            {THEME_OPTIONS.map(({ key, label: tLabel }) => {
              const active = settings.theme === key;
              return (
                <button
                  key={key}
                  onClick={() => update({ theme: key })}
                  className="rounded-xl border-2 p-2 transition-all duration-200 focus:outline-none"
                  style={
                    active
                      ? { borderColor: accent }
                      : { borderColor: isDark ? "#374151" : "#e5e7eb" }
                  }
                  aria-pressed={active}
                >
                  {key === "auto" && (
                    <div className="h-16 rounded-lg bg-gradient-to-r from-purple-200 to-gray-100" />
                  )}
                  {key === "light" && (
                    <div className="relative h-16 rounded-lg bg-gray-100">
                      <span
                        className="absolute bottom-1 left-1 h-3 w-3 rounded-full transition-colors"
                        style={{ backgroundColor: active ? accent : "#9ca3af" }}
                      />
                    </div>
                  )}
                  {key === "dark" && (
                    <div className="h-16 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600" />
                  )}
                  <p
                    className={`mt-2 text-sm ${active ? "font-semibold" : sub}`}
                    style={active ? { color: accent } : {}}
                  >
                    {tLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Accent color ── */}
        <div className={`border-t ${border} pt-5`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`font-medium ${label}`}>Accent color</p>
              <p className={`text-sm ${sub}`}>
                Pick your platform&apos;s main color
              </p>
            </div>
            <div className="flex gap-2">
              {ACCENT_COLORS.map((c) => {
                const isSelected = settings.accentColor === c.value;
                return (
                  <button
                    key={c.name}
                    onClick={() => update({ accentColor: c.value })}
                    className="h-5 w-5 rounded-full transition-transform hover:scale-110 focus:outline-none"
                    style={{
                      backgroundColor: c.value,
                      outline: isSelected ? `2px solid ${c.value}` : "2px solid transparent",
                      outlineOffset: "2px",
                      transform: isSelected ? "scale(1.25)" : undefined,
                    }}
                    aria-label={`Accent ${c.name}`}
                    aria-pressed={isSelected}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Toggles ── */}
        <div className={`border-t ${border} pt-5 space-y-4`}>
          {(
            [
              { key: "reduceMotion",    label: "Reduce motion"      },
              { key: "autoPlay",        label: "Auto play"          },
              { key: "highQualityPhoto",label: "High quality photo" },
            ] as { key: keyof Settings; label: string }[]
          ).map(({ key, label: tLabel }) => {
            const isOn = settings[key] as boolean;
            return (
              <div key={key} className="flex items-center justify-between">
                <p className={label}>{tLabel}</p>
                <button
                  onClick={() => update({ [key]: !isOn })}
                  className="relative h-5 w-10 rounded-full transition-colors duration-200 focus:outline-none"
                  style={{ backgroundColor: isOn ? accent : "#d1d5db" }}
                  aria-pressed={isOn}
                  aria-label={tLabel}
                >
                  <span
                    className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all duration-200"
                    style={{ left: isOn ? "calc(100% - 18px)" : "2px" }}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* ── Footer ── */}
        <div className={`mt-1 border-t ${border} pt-5`}>
          <div className="flex items-center justify-between">
            <button
              onClick={handleReset}
              className={`text-sm ${sub} hover:underline transition-opacity`}
            >
              Reset to default
            </button>
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                disabled={!hasChanges}
                className={`rounded-lg border px-4 py-2 text-sm transition-colors disabled:opacity-40 ${cancelClass}`}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!hasChanges}
                className="rounded-lg px-4 py-2 text-sm text-white shadow transition-opacity hover:opacity-90 disabled:opacity-40"
                style={{ backgroundColor: accent }}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
