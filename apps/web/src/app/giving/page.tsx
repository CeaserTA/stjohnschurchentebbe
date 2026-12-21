import type { Metadata } from "next";
import Link from "next/link";
import { getGivingAccounts, getSettings } from "@/lib/content";
import { formatPhoneDisplay } from "@stjohns/shared";
import { CopyButton } from "@/components/giving/copy-button";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Give your tithes, offerings, and donations to St. John's Parish Church, Entebbe via Mobile Money or bank transfer.",
  alternates: {
    canonical: "/giving",
  },
};

export default async function GivingPage() {
  const [giving, settings] = await Promise.all([
    getGivingAccounts(),
    getSettings(),
  ]);

  // TODO(TBC: Q-09): Confirm which parish fund or purpose maps to each Stanbic and Equity account with the Treasurer.
  const primaryPhone = settings.phones[0] ?? "+256755094626";

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <div className="flex flex-col gap-10 text-left">
        <header className="flex max-w-[680px] flex-col gap-4">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
            Give
          </h1>
          <blockquote className="flex flex-col gap-1 border-l-2 border-accent py-1 pl-4">
            <p className="text-[17px] leading-[1.6] text-foreground text-pretty">
              &ldquo;{giving.scripture}&rdquo;
            </p>
            <footer className="text-[14px] font-semibold text-muted-foreground">
              {giving.scriptureRef}
            </footer>
          </blockquote>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <section aria-labelledby="mobile-money-heading" className="flex flex-col gap-4">
            <h2
              id="mobile-money-heading"
              className="font-heading text-[24px] font-semibold leading-[1.25] text-primary"
            >
              Mobile money
            </h2>
            <ul className="divide-y divide-border border-y border-border">
              {giving.mobileMoney.map((account) => (
                <li
                  key={account.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-heading text-[18px] font-semibold leading-[1.35] text-primary">
                      {account.provider}
                    </span>
                    <span className="text-[15px] text-muted-foreground tabular-nums">
                      Dial {account.dialCode}
                    </span>
                    <span className="text-[15px] text-foreground tabular-nums">
                      Merchant code:{" "}
                      <strong className="font-semibold">{account.merchantCode}</strong>
                    </span>
                    {account.purpose ? (
                      <span className="text-[14px] text-muted-foreground">
                        {account.purpose}
                      </span>
                    ) : null}
                  </div>
                  <CopyButton
                    value={account.merchantCode}
                    description={`${account.provider} merchant code`}
                  />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="bank-accounts-heading" className="flex flex-col gap-4">
            <h2
              id="bank-accounts-heading"
              className="font-heading text-[24px] font-semibold leading-[1.25] text-primary"
            >
              Bank accounts
            </h2>
            <ul className="divide-y divide-border border-y border-border">
              {giving.bankAccounts.map((account) => (
                <li
                  key={account.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex min-w-0 flex-col gap-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-heading text-[18px] font-semibold leading-[1.35] text-primary">
                        {account.bank}
                      </span>
                      {!account.bank.toUpperCase().includes(account.currency) ? (
                        <span className="text-[13px] font-semibold text-muted-foreground">
                          {account.currency}
                        </span>
                      ) : null}
                    </div>
                    <span className="text-[15px] text-muted-foreground">
                      Account name: {account.accountName}
                    </span>
                    <span className="text-[15px] text-foreground tabular-nums">
                      Account number:{" "}
                      <strong className="font-semibold">{account.accountNumber}</strong>
                    </span>
                    {account.purpose ? (
                      <span className="text-[14px] text-muted-foreground">
                        {account.purpose}
                      </span>
                    ) : null}
                  </div>
                  <CopyButton
                    value={account.accountNumber}
                    description={`${account.bank} account number`}
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section
          aria-label="Additional giving information"
          className="flex flex-col gap-3 rounded-md border border-border bg-surface p-6 text-left"
        >
          <p className="text-[17px] font-semibold leading-[1.5] text-primary">
            You can also give at any Sunday service.
          </p>
          <p className="max-w-[68ch] text-[15px] leading-[1.55] text-foreground text-pretty">
            Please verify that the recipient name shows St. John&apos;s Parish Church,
            Entebbe before confirming a mobile money or bank transfer. Online giving
            records and digital receipts will be added in a future phase; if you need an
            official parish receipt or have a question about a transfer, contact the
            Parish Office on{" "}
            <a
              href={`tel:${primaryPhone}`}
              className="font-semibold text-primary underline underline-offset-4 tabular-nums"
            >
              {formatPhoneDisplay(primaryPhone)}
            </a>{" "}
            or{" "}
            <Link
              href="/contact-us"
              className="font-semibold text-primary underline underline-offset-4"
            >
              send us a message
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
