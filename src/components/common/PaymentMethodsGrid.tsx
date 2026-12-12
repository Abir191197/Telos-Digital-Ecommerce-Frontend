import React from "react";
import Image from "next/image";

const PAYMENT_PARTNERS = [
  { name: "VISA", src: "/images/payment-partners/visa.png" },
  { name: "Mastercard", src: "/images/payment-partners/mastercard.svg" },
  { name: "American Express", src: "/images/payment-partners/amex.png" },
  { name: "UnionPay", src: "/images/payment-partners/unionpay.svg" },
  { name: "bKash", src: "/images/payment-partners/bkash.png" },
  { name: "Nagad", src: "/images/payment-partners/nagad.png" },
  { name: "Rocket", src: "/images/payment-partners/rocket.webp" },
  { name: "Upay", src: "/images/payment-partners/upay.svg" },
];

export function PaymentMethodsGrid({ horizontal = false }: { horizontal?: boolean }) {
  if (horizontal) {
    return (
      <div className="flex flex-col md:flex-row items-center justify-between gap-3.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 shrink-0 text-center md:text-left">
          Secure Payments
        </span>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-1.5 sm:gap-2">
          {PAYMENT_PARTNERS.map((partner) => {
            const isAmex = partner.name === "American Express";
            const isSvg = partner.src.endsWith(".svg");
            return (
              <div
                key={partner.name}
                className="flex h-8 w-[50px] items-center justify-center rounded-[4px] bg-zinc-200/90 hover:bg-zinc-100 p-1 overflow-hidden transition-colors"
                title={partner.name}
              >
                <div className={`relative w-full ${isAmex ? "h-7 scale-110" : "h-5"}`}>
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    fill
                    sizes="56px"
                    unoptimized={isSvg}
                    className="object-contain"
                  />
                </div>
              </div>
            );
          })}

          {/* Cash on Delivery — unified bg-zinc-200/90 plate */}
          <div
            className="flex h-8 items-center justify-center rounded-[4px] bg-zinc-200/90 hover:bg-zinc-100 px-2.5 text-center leading-none transition-colors"
            title="Cash on Delivery"
          >
            <span className="text-[10px] font-extrabold tracking-tight text-zinc-900 whitespace-nowrap">
              Cash on <span className="text-amber-700">Delivery</span>
            </span>
          </div>

          {/* Secured by SSLCOMMERZ — unified bg-zinc-200/90 plate */}
          <div className="flex h-8 items-center justify-center gap-1.5 rounded-[4px] bg-zinc-200/90 hover:bg-zinc-100 px-2.5 transition-colors">
            <span className="text-[9px] text-zinc-600 shrink-0 font-semibold select-none">
              Secured by
            </span>
            <div className="relative h-4 w-[82px]">
              <Image
                src="/images/payment-partners/sslcommerz.png"
                alt="SSLCOMMERZ"
                fill
                sizes="90px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
        Secure Payments
      </h4>

      <div className="grid grid-cols-4 gap-1.5 w-full max-w-xs">
        {PAYMENT_PARTNERS.map((partner) => {
          const isAmex = partner.name === "American Express";
          const isSvg = partner.src.endsWith(".svg");
          return (
            <div
              key={partner.name}
              className="flex h-9 items-center justify-center rounded-[4px] bg-zinc-200/90 hover:bg-zinc-100 p-1 overflow-hidden transition-colors"
              title={partner.name}
            >
              <div
                className={`relative w-full ${
                  isAmex ? "h-8 scale-115" : "h-5"
                }`}
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  sizes="72px"
                  unoptimized={isSvg}
                  className="object-contain"
                />
              </div>
            </div>
          );
        })}

        {/* Cash on Delivery */}
        <div
          className="col-span-2 flex h-8 items-center justify-center rounded-[4px] bg-zinc-200/90 hover:bg-zinc-100 px-2 text-center leading-none transition-colors"
          title="Cash on Delivery"
        >
          <span className="text-[10px] font-extrabold text-zinc-900 tracking-tight whitespace-nowrap">
            Cash on <span className="text-amber-700">Delivery</span>
          </span>
        </div>

        {/* Secured by SSLCOMMERZ */}
        <div className="col-span-2 flex h-8 items-center justify-center gap-1 rounded-[4px] bg-zinc-200/90 hover:bg-zinc-100 px-2 transition-colors">
          <div className="relative h-4 w-20">
            <Image
              src="/images/payment-partners/sslcommerz.png"
              alt="SSLCOMMERZ"
              fill
              sizes="90px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
