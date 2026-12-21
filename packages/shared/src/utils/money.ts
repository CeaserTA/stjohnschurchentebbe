import type { Currency } from "../enums";

/**
 * Exact-precision Money value object backed by bigint minor units (1/100th of currency unit).
 * Never uses floating-point arithmetic.
 */
export class Money {
  readonly minorUnits: bigint;
  readonly currency: Currency;

  private constructor(minorUnits: bigint, currency: Currency) {
    this.minorUnits = minorUnits;
    this.currency = currency;
  }

  static fromMinorUnits(minorUnits: bigint, currency: Currency = "UGX"): Money {
    return new Money(minorUnits, currency);
  }

  static fromMajorUnits(amount: number | string, currency: Currency = "UGX"): Money {
    const raw = typeof amount === "number" ? String(amount) : amount.trim().replace(/,/g, "");
    if (!/^-?\d+(\.\d{1,2})?$/.test(raw)) {
      throw new Error(`Invalid monetary amount: "${amount}"`);
    }
    const negative = raw.startsWith("-");
    const unsigned = negative ? raw.slice(1) : raw;
    const [wholePart = "0", fracPart = ""] = unsigned.split(".");
    const minor = BigInt(wholePart) * 100n + BigInt(fracPart.padEnd(2, "0"));
    return new Money(negative ? -minor : minor, currency);
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.minorUnits + other.minorUnits, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.minorUnits - other.minorUnits, this.currency);
  }

  equals(other: Money): boolean {
    return this.currency === other.currency && this.minorUnits === other.minorUnits;
  }

  isPositive(): boolean {
    return this.minorUnits > 0n;
  }

  /** Serializes to exact decimal string for Prisma Decimal(14,2) and JSON payloads. */
  toDecimalString(): string {
    const negative = this.minorUnits < 0n;
    const abs = negative ? -this.minorUnits : this.minorUnits;
    const whole = abs / 100n;
    const frac = (abs % 100n).toString().padStart(2, "0");
    return `${negative ? "-" : ""}${whole}.${frac}`;
  }

  /**
   * Formats per AGENTS.md §3:
   * - UGX: no decimals shown, e.g. "UGX 50,000"
   * - USD: 2 decimals shown, e.g. "USD 25.00"
   */
  format(): string {
    const negative = this.minorUnits < 0n;
    const abs = negative ? -this.minorUnits : this.minorUnits;
    const whole = abs / 100n;
    const frac = (abs % 100n).toString().padStart(2, "0");
    const formattedWhole = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const sign = negative ? "-" : "";

    if (this.currency === "UGX") {
      return `${sign}UGX ${formattedWhole}`;
    }
    return `${sign}USD ${formattedWhole}.${frac}`;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(`Currency mismatch: cannot combine ${this.currency} with ${other.currency}`);
    }
  }
}
