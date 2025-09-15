// Navigation constants (realistic data with labels + paths)
export const NAVIGATION_CONSTANTS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Profile", path: "/profile" },
  { name: "Settings", path: "/settings" },
];

// Feature constants (realistic app features)
export const FEATURE_CONSTANTS = [
  { key: "dark_mode", label: "Dark Mode", description: "Switch between light and dark themes" },
  { key: "new_dashboard", label: "New Dashboard", description: "Access the updated dashboard UI" },
  { key: "offline_mode", label: "Offline Mode", description: "Use the app without an internet connection" },
  { key: "multi_language", label: "Multi-language", description: "Support for multiple languages" },
  { key: "voice_assistant", label: "Voice Assistant", description: "Control the app with voice commands" },
];

// Feedback constants (types + statuses)
export const FEEDBACK_CONSTANTS = {
  TYPE: [
    { key: "bug", label: "Bug Report" },
    { key: "feature_request", label: "Feature Request" },
    { key: "general", label: "General Feedback" },
  ],
  STATUS: [
    { key: "new", label: "New" },
    { key: "in_progress", label: "In Progress" },
    { key: "resolved", label: "Resolved" },
  ],
};

// User roles (real-world roles with permissions)
export const USER_ROLES = [
  { role: "admin", permissions: ["manage_users", "edit_content", "view_reports", "configure_settings"] },
  { role: "editor", permissions: ["edit_content", "view_reports"] },
  { role: "viewer", permissions: ["view_content"] },
  { role: "guest", permissions: ["limited_access"] },
];

// App settings (default realistic settings)
export const APP_SETTINGS = {
  theme: "light", // default theme
  language: "en", // default language
  notifications_enabled: true,
  auto_save_interval: 300, // in seconds (5 minutes)
};
