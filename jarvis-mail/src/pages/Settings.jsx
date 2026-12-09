import { useState } from "react";

import {
  User,
  Bell,
  Palette,
  Sparkles,
  Mail,
  Save,
  Shield,
  RotateCcw,
} from "lucide-react";

/* ================= DEFAULT SETTINGS ================= */

const defaultSettings = {
  name: "Manthan",
  email: "manthan@example.com",
  notifications: true,
  desktopNotifications: false,
  sound: true,
  emailPreview: true,
  aiSuggestions: true,
  aiWriting: true,
  autoSave: true,
  theme: "dark",
  signature: "Best regards,\nManthan",
};

/* ================= TOGGLE COMPONENT ================= */

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      style={{
        width: "44px",
        height: "24px",
        borderRadius: "20px",
        border: "none",
        background: checked ? "#D4AF37" : "#444",
        position: "relative",
        transition: "0.2s",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "23px" : "3px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: "#fff",
          transition: "0.2s",
        }}
      />
    </button>
  );
}

/* ================= SETTING ROW COMPONENT ================= */

function SettingRow({
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="settings-row">
      <div>
        <h4>{title}</h4>
        <p>{description}</p>
      </div>

      <Toggle
        checked={checked}
        onChange={onChange}
      />
    </div>
  );
}

/* ================= SETTINGS PAGE ================= */

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("jarvis_settings");

      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  /* UPDATE SETTINGS */

  const handleChange = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  /* SAVE SETTINGS */

  const saveSettings = () => {
    localStorage.setItem(
      "jarvis_settings",
      JSON.stringify(settings)
    );

    setMessage("Settings saved successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  /* RESET SETTINGS */

  const resetSettings = () => {
    const resetData = { ...defaultSettings };

    setSettings(resetData);

    localStorage.setItem(
      "jarvis_settings",
      JSON.stringify(resetData)
    );

    setMessage("Settings restored to default!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="settings-page">

      {/* PAGE HEADER */}

      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>
            Manage your JARVIS experience and preferences.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={saveSettings}
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      {/* SUCCESS MESSAGE */}

      {message && (
        <div className="notification">
          {message}
        </div>
      )}

      {/* PROFILE SETTINGS */}

      <section className="settings-card">
        <h2>
          <User size={19} className="text-gold" />
          {" "}Profile Settings
        </h2>

        <div className="form-group">
          <label>Full Name</label>

          <input
            type="text"
            value={settings.name}
            onChange={(e) =>
              handleChange("name", e.target.value)
            }
            placeholder="Enter your name"
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>

          <input
            type="email"
            value={settings.email}
            onChange={(e) =>
              handleChange("email", e.target.value)
            }
            placeholder="Enter your email"
          />
        </div>
      </section>

      {/* NOTIFICATION SETTINGS */}

      <section className="settings-card">
        <h2>
          <Bell size={19} className="text-gold" />
          {" "}Notifications
        </h2>

        <SettingRow
          title="Email Notifications"
          description="Receive notifications about email activity."
          checked={settings.notifications}
          onChange={(value) =>
            handleChange("notifications", value)
          }
        />

        <SettingRow
          title="Desktop Notifications"
          description="Allow browser desktop notifications."
          checked={settings.desktopNotifications}
          onChange={(value) =>
            handleChange("desktopNotifications", value)
          }
        />

        <SettingRow
          title="Notification Sound"
          description="Play a sound when a notification arrives."
          checked={settings.sound}
          onChange={(value) =>
            handleChange("sound", value)
          }
        />
      </section>

      {/* EMAIL PREFERENCES */}

      <section className="settings-card">
        <h2>
          <Mail size={19} className="text-gold" />
          {" "}Email Preferences
        </h2>

        <SettingRow
          title="Email Preview"
          description="Show email previews in your email lists."
          checked={settings.emailPreview}
          onChange={(value) =>
            handleChange("emailPreview", value)
          }
        />

        <SettingRow
          title="Automatic Draft Saving"
          description="Enable automatic draft saving preference."
          checked={settings.autoSave}
          onChange={(value) =>
            handleChange("autoSave", value)
          }
        />

        <div className="form-group">
          <label>Email Signature</label>

          <textarea
            value={settings.signature}
            onChange={(e) =>
              handleChange("signature", e.target.value)
            }
            placeholder="Write your email signature..."
          />
        </div>
      </section>

      {/* AI SETTINGS */}

      <section className="settings-card">
        <h2>
          <Sparkles size={19} className="text-gold" />
          {" "}AI Assistant Preferences
        </h2>

        <SettingRow
          title="AI Suggestions"
          description="Allow JARVIS to suggest email improvements."
          checked={settings.aiSuggestions}
          onChange={(value) =>
            handleChange("aiSuggestions", value)
          }
        />

        <SettingRow
          title="AI Email Writing"
          description="Enable AI-assisted email writing tools."
          checked={settings.aiWriting}
          onChange={(value) =>
            handleChange("aiWriting", value)
          }
        />
      </section>

      {/* APPEARANCE SETTINGS */}

      <section className="settings-card">
        <h2>
          <Palette size={19} className="text-gold" />
          {" "}Appearance
        </h2>

        <div className="form-group">
          <label>Application Theme</label>

          <select
            value={settings.theme}
            onChange={(e) =>
              handleChange("theme", e.target.value)
            }
          >
            <option value="dark">
              Dark Black & Gold
            </option>

            <option value="light">
              Light
            </option>
          </select>
        </div>

        <p className="text-muted">
          Theme selection is currently saved as a preference.
          The interface still uses the black and gold design.
        </p>
      </section>

      {/* SECURITY SETTINGS */}

      <section className="settings-card">
        <h2>
          <Shield size={19} className="text-gold" />
          {" "}Security & Privacy
        </h2>

        <div className="settings-row">
          <div>
            <h4>Local Data Storage</h4>
            <p>
              Your demo settings are stored in browser LocalStorage.
            </p>
          </div>

          <span className="status status-success">
            Active
          </span>
        </div>
      </section>

      {/* BOTTOM ACTION BUTTONS */}

      <div
        className="flex gap-10"
        style={{ marginTop: "22px" }}
      >
        <button
          className="primary-btn"
          onClick={saveSettings}
        >
          <Save size={17} />
          Save Settings
        </button>

        <button
          className="secondary-btn"
          onClick={resetSettings}
        >
          <RotateCcw size={17} />
          Reset Defaults
        </button>
      </div>

    </div>
  );
}

export default Settings;