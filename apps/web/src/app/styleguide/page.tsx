import { notFound } from "next/navigation";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Empty,
  EmptyDescription,
  EmptyTitle,
  Input,
  Label,
  Separator,
  Skeleton,
} from "@stjohns/ui";

const COLOR_SWATCHES = [
  { name: "Primary (Logo Navy)", token: "--primary", hex: "#002960", className: "bg-primary text-primary-foreground" },
  { name: "Primary Dark", token: "--primary-dark", hex: "#001D44", className: "bg-primary-dark text-primary-foreground" },
  { name: "Accent (Give Gold)", token: "--accent", hex: "#8A6418", className: "bg-accent text-accent-foreground" },
  { name: "Background", token: "--background", hex: "#FFFFFF", className: "bg-background text-foreground border border-border" },
  { name: "Surface", token: "--surface", hex: "#F3F5F7", className: "bg-surface text-foreground border border-border" },
  { name: "Ink / Foreground", token: "--foreground", hex: "#1B1F27", className: "bg-foreground text-background" },
  { name: "Muted Foreground", token: "--muted-foreground", hex: "#525B69", className: "bg-muted-foreground text-background" },
  { name: "Destructive", token: "--destructive", hex: "#B3261E", className: "bg-destructive text-destructive-foreground" },
];

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-4 py-12 md:px-8">
      <header className="flex flex-col gap-2 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary md:text-[36px]">
          St. John&apos;s Parish Church design system
        </h1>
        <p className="max-w-[68ch] text-[17px] text-muted-foreground">
          Development-only token and component reference (not routed in production). Tokens sampled
          from the church logo and defined in docs/design/DESIGN.md.
        </p>
      </header>

      <Separator />

      <section className="flex flex-col gap-6">
        <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary">
          Colour tokens
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLOR_SWATCHES.map((swatch) => (
            <div
              key={swatch.token}
              className="flex flex-col overflow-hidden rounded-md border border-border"
            >
              <div className={`flex h-20 items-end p-3 text-[13px] font-semibold ${swatch.className}`}>
                {swatch.hex}
              </div>
              <div className="flex flex-col gap-0.5 bg-background p-3">
                <span className="text-[15px] font-semibold text-foreground">{swatch.name}</span>
                <span className="text-[13px] text-muted-foreground">{swatch.token}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary">
          Typography
        </h2>
        <div className="flex flex-col gap-4 rounded-md border border-border p-6">
          <p className="font-heading text-[36px] font-semibold leading-[1.2] text-primary">
            Display heading — Source Serif 4 (36px / 28px mobile)
          </p>
          <p className="font-heading text-[24px] font-semibold leading-[1.25] text-primary">
            Section heading — Source Serif 4 (24px)
          </p>
          <p className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
            Subsection heading — Source Serif 4 (20px)
          </p>
          <p className="max-w-[68ch] text-[17px] leading-[1.6] text-foreground">
            Body copy — Source Sans 3 at 17px with 1.6 line height. Join us this Sunday at 7:00 AM,
            9:00 AM, 11:00 AM, or 3:00 PM.
          </p>
          <p className="text-[15px] leading-[1.5] text-muted-foreground">
            Secondary metadata — 15px muted ink (#525B69) for times, dates and helper text.
          </p>
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-6">
        <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary">
          Buttons and badges
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="default">Plan your visit</Button>
          <Button variant="secondary">Watch live</Button>
          <Button variant="accent">Give</Button>
          <Button variant="outline">Secondary outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">All sermons</Button>
          <Button variant="destructive">Remove</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">Active</Badge>
          <Badge variant="secondary">Fellowship</Badge>
          <Badge variant="accent">Today</Badge>
          <Badge variant="outline">Ongoing</Badge>
          <Badge variant="destructive">Failed</Badge>
        </div>
      </section>

      <Separator />

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Form controls</CardTitle>
            <CardDescription>Minimum 44px touch targets with visible focus rings.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="sg-email">Newsletter</Label>
              <Input id="sg-email" type="email" placeholder="you@example.com" />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="button">Subscribe</Button>
          </CardFooter>
        </Card>

        <div className="flex flex-col gap-4">
          <Alert>
            <AlertTitle>Parish notice</AlertTitle>
            <AlertDescription>
              Confirmation classes meet every Saturday at 3:00 PM at the parish office.
            </AlertDescription>
          </Alert>
          <Empty>
            <EmptyTitle>Upcoming events</EmptyTitle>
            <EmptyDescription>
              No upcoming events. See the weekly programme for regular services.
            </EmptyDescription>
          </Empty>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
