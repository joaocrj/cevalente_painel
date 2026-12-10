import type { Pageview } from '../src/types/analytics'

// Fixtures exclusivas dos testes; não são importadas pelo código da aplicação.
export const row = (
  id: string,
  date: string,
  visitor = 'visitor-a',
  session = 'session-a',
  path = '/fixture/',
): Pageview => ({
  pageview_id: id,
  visitor_id: visitor,
  session_id: session,
  path,
  page_started_at: date,
  pageview_received: true,
  referrer_host: null,
  utm_source: null,
  utm_medium: null,
  utm_campaign: null,
  utm_term: null,
  utm_content: null,
  device_type: null,
  device_source: null,
  country: null,
  region: null,
  city: null,
  geo_source: null,
})
