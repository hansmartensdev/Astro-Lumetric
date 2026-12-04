/**
 * Where the "Start free" buttons lead (theme.config.mjs → signUp): the
 * header's button and the phone menu's, the homepage hero's first button,
 * the closing bands' first button, and the Free and Growth plans. Without a
 * sign-up address they lead to the Pricing page; "Compare plans" always does,
 * and the last plan leads to Contact.
 */
import { settings } from '@/config/theme.config.mjs';
import { localizeRoute, type Locale } from '@/i18n';

export function signUpHref(locale: Locale): string {
  return settings.signUp || localizeRoute('pricing', locale);
}
