/**
 * Web-mail compose links. These open the visitor's own web mail (Gmail or Outlook) in a new tab with the
 * message pre-filled, so it is sent from whichever account they are already signed into in their browser.
 * No mail app (mailto) and no server are needed.
 */
export interface ComposeInput {
  to: string;
  subject?: string;
  body?: string;
}

export function gmailComposeUrl({ to, subject = '', body = '' }: ComposeInput): string {
  const q = new URLSearchParams({ view: 'cm', fs: '1', to, su: subject, body });
  return `https://mail.google.com/mail/?${q.toString()}`;
}

export function outlookComposeUrl({ to, subject = '', body = '' }: ComposeInput): string {
  const q = new URLSearchParams({ to, subject, body });
  return `https://outlook.live.com/mail/0/deeplink/compose?${q.toString()}`;
}

export function mailtoUrl({ to, subject = '', body = '' }: ComposeInput): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
