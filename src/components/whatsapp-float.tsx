import { QuoteButton } from "@/components/quote-button";

export function WhatsappFloat() {
  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      <QuoteButton className="h-14 w-14 rounded-full bg-forest p-0 text-cream shadow-lg hover:bg-leaf" aria-label="WhatsApp">
        <span className="sr-only">WhatsApp</span>
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden>
          <path d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.4-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5ZM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.2.7.7-3.1-.2-.3A9 9 0 1 1 12 21Zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.3-.4a.5.5 0 0 0 0-.5l-.9-2.1c-.2-.6-.5-.5-.6-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6.1 6.1 0 0 0 1.3 3.2 14 14 0 0 0 5.4 4.8 6.2 6.2 0 0 0 3.5.9 3 3 0 0 0 2-1.3 2.4 2.4 0 0 0 .2-1.3c-.1-.2-.3-.2-.6-.3Z" />
        </svg>
      </QuoteButton>
    </div>
  );
}
