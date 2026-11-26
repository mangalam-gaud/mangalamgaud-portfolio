/**
 * Unified Google Analytics 4 (G-D09HR9DHP2) and Google Tag Manager (GTM-WRGL4PDT) Telemetry Client.
 */

export const GA_MEASUREMENT_ID = "G-D09HR9DHP2";
export const GTM_CONTAINER_ID = "GTM-WRGL4PDT";

/**
 * Universal safe event dispatcher to both gtag and dataLayer.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;

  const payload = {
    ...params,
    timestamp: Date.now(),
  };

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...payload,
      });
    }
  } catch {
    // Ignore
  }

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }
  } catch {
    // Ignore
  }
}

/**
 * Track SPA virtual page views with accurate path, title, and full URL.
 */
export function trackPageView(path, title) {
  if (typeof window === "undefined") return;

  const pageTitle = title || document.title || "Mangalam Gaud";
  const pageLocation = window.location.href;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: path,
        page_title: pageTitle,
        page_location: pageLocation,
        send_to: GA_MEASUREMENT_ID,
      });
    }
  } catch {
    // Ignore
  }

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "virtual_page_view",
        page_path: path,
        page_title: pageTitle,
        page_location: pageLocation,
      });
    }
  } catch {
    // Ignore
  }
}

export function trackResumeDownload(method = "pdf", role = "general", context = "studio") {
  trackEvent("resume_download", {
    method,
    role,
    context,
    label: `${String(role).toUpperCase()} - ${String(method).toUpperCase()}`,
  });
}

export function trackResumePreview(kind) {
  trackEvent("resume_preview_open", {
    preview_format: kind,
  });
}

export function trackResumeAnalysis(role, score, matchedCount) {
  trackEvent("resume_analysis_computed", {
    role,
    match_score: score,
    matched_skills_count: matchedCount,
  });
}

export function trackResumeCopyBrief(role, score) {
  trackEvent("resume_copy_brief", {
    role,
    match_score: score,
  });
}

export function trackProjectClick(projectId, projectTitle, linkType) {
  trackEvent("project_interaction", {
    project_id: projectId,
    project_title: projectTitle,
    link_type: linkType,
  });
}

export function trackProjectFilter(filter) {
  trackEvent("project_filter_change", {
    filter_category: filter,
  });
}

export function trackContactClick(channel, target) {
  trackEvent("contact_channel_click", {
    channel,
    target: target || channel,
  });
}

export function trackContactEmailInitiate(context) {
  trackEvent("contact_email_initiate", {
    source_context: context,
  });
}

export function trackModeChange(mode) {
  trackEvent("discipline_mode_change", {
    selected_mode: mode,
  });
}

export function trackCommandPalette(action, itemOrQuery) {
  trackEvent("command_palette_action", {
    action,
    item_or_query: itemOrQuery || "",
  });
}

export function trackBootSequence(action, durationMs = 0) {
  trackEvent("boot_calibration", {
    action,
    duration_ms: durationMs,
  });
}
