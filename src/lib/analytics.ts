import posthog from 'posthog-js'
import { config } from '../config'

/**
 * PostHog product analytics. Does nothing until VITE_POSTHOG_KEY is set,
 * so local dev without a key works fine.
 *
 * Funnel events (build an "Insights → Funnel" in PostHog with these, in order):
 *   $pageview → listing_viewed → request_clicked → request_submitted → survey_clicked
 *
 * Privacy: we never send emails, names, or notes to PostHog. Those only go to the Google Sheet.
 */
const key = (import.meta.env.VITE_POSTHOG_KEY as string | undefined)?.trim()
const host = (import.meta.env.VITE_POSTHOG_HOST as string | undefined)?.trim() || 'https://us.i.posthog.com'
let enabled = false

export function initAnalytics() {
  if (!key || enabled) return
  posthog.init(key, {
    api_host: host,
    person_profiles: 'identified_only',
    capture_pageview: false, // the site uses #/ routes, so we send page views ourselves
    capture_pageleave: true,
    session_recording: { maskAllInputs: true },
  })
  enabled = true

  // Count clicks on any survey link (header, footer, beta pop-up, "Request sent" screen).
  if (config.surveyUrl) {
    document.addEventListener('click', e => {
      const a = (e.target as Element | null)?.closest?.('a')
      if (a && a.href === new URL(config.surveyUrl, location.href).href) {
        track('survey_clicked', { location: a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : a.closest('.beta-modal') ? 'beta_notice' : 'request_sent' })
      }
    }, true)
  }
}

export function track(event: string, props?: Record<string, unknown>) {
  if (enabled) posthog.capture(event, props)
}

export function trackPageview(page: string) {
  if (enabled) posthog.capture('$pageview', { page })
}
