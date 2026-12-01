import { whatsappHref } from "@/lib/whatsapp";

export function WhatsappFloat() {
  const href = whatsappHref();
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      title="WhatsApp"
      className="wa-float fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-50 grid h-[56px] w-[56px] place-items-center rounded-full bg-[#25D366] text-white sm:bottom-7 sm:right-7 sm:h-[60px] sm:w-[60px]"
    >
      <svg viewBox="0 0 32 32" className="h-[34px] w-[34px] fill-current sm:h-[36px] sm:w-[36px]" aria-hidden>
        <path d="M19.11 17.2c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
        <path d="M16.04 3C9.4 3 4 8.37 4 14.96c0 2.1.55 4.15 1.6 5.96L4 29l8.25-2.16A12.96 12.96 0 0 0 16.04 27C22.67 27 28 21.63 28 15.04 28 8.37 22.67 3 16.04 3zm0 21.8h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-4.09 1.07 1.09-3.99-.26-.41a10.77 10.77 0 0 1-1.65-5.75c0-5.96 4.85-10.8 10.82-10.8 2.89 0 5.6 1.13 7.65 3.17a10.73 10.73 0 0 1 3.16 7.64c0 5.96-4.85 10.8-10.81 10.8z" />
      </svg>
    </a>
  );
}
