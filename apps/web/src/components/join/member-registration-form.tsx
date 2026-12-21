"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Upload, X } from "lucide-react";
import { toast } from "sonner";
import {
  MemberRegistrationSchema,
  MemberRegistrationStep1Schema,
  MemberRegistrationStep2Schema,
  MemberRegistrationStep3Schema,
  formatDate,
  getTodayKampalaIso,
  isValidPhone,
  normalizePhone,
  type CellGroup,
} from "@stjohns/shared";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Checkbox,
  Input,
  Label,
  Progress,
  Textarea,
} from "@stjohns/ui";

const DRAFT_STORAGE_KEY = "sje_member_registration_draft_v1";
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

const STEPS = [
  { id: 1, title: "About you" },
  { id: 2, title: "Contact" },
  { id: 3, title: "Church life" },
  { id: 4, title: "Finish" },
] as const;

type StepNumber = 1 | 2 | 3 | 4;

interface DraftState {
  fullName: string;
  dateOfBirth: string;
  gender: "" | "FEMALE" | "MALE";
  maritalStatus: "" | "SINGLE" | "MARRIED" | "DIVORCED" | "WIDOWED";
  phone: string;
  email: string;
  residentialAddress: string;
  dateJoined: string;
  cellGroup: "" | "north" | "east" | "south" | "west";
  newsletter: boolean;
}

type FieldErrorKey =
  | "fullName"
  | "dateOfBirth"
  | "gender"
  | "maritalStatus"
  | "phone"
  | "email"
  | "residentialAddress"
  | "dateJoined"
  | "cellGroup"
  | "photo"
  | "password"
  | "confirmPassword"
  | "consent";

type FieldErrors = Partial<Record<FieldErrorKey, string>>;

interface MemberRegistrationFormProps {
  cellGroups: CellGroup[];
  initialMinistryName?: string | null;
  initialSource: "WEB" | "QR";
}

const INITIAL_DRAFT: DraftState = {
  fullName: "",
  dateOfBirth: "",
  gender: "",
  maritalStatus: "",
  phone: "",
  email: "",
  residentialAddress: "",
  dateJoined: "",
  cellGroup: "",
  newsletter: false,
};

const draftListeners = new Set<() => void>();
let cachedRawDraft: string | null = null;
let cachedDraftSnapshot: DraftState = INITIAL_DRAFT;

function parseDraft(raw: string | null): DraftState {
  if (!raw) return INITIAL_DRAFT;
  try {
    const parsed = JSON.parse(raw) as Partial<DraftState>;
    return {
      fullName: typeof parsed.fullName === "string" ? parsed.fullName : "",
      dateOfBirth: typeof parsed.dateOfBirth === "string" ? parsed.dateOfBirth : "",
      gender:
        parsed.gender === "FEMALE" || parsed.gender === "MALE" ? parsed.gender : "",
      maritalStatus:
        parsed.maritalStatus === "SINGLE" ||
        parsed.maritalStatus === "MARRIED" ||
        parsed.maritalStatus === "DIVORCED" ||
        parsed.maritalStatus === "WIDOWED"
          ? parsed.maritalStatus
          : "",
      phone: typeof parsed.phone === "string" ? parsed.phone : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      residentialAddress:
        typeof parsed.residentialAddress === "string" ? parsed.residentialAddress : "",
      dateJoined: typeof parsed.dateJoined === "string" ? parsed.dateJoined : "",
      cellGroup:
        parsed.cellGroup === "north" ||
        parsed.cellGroup === "east" ||
        parsed.cellGroup === "south" ||
        parsed.cellGroup === "west"
          ? parsed.cellGroup
          : "",
      newsletter: typeof parsed.newsletter === "boolean" ? parsed.newsletter : false,
    };
  } catch {
    return INITIAL_DRAFT;
  }
}

function getClientDraftSnapshot(): DraftState {
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw !== cachedRawDraft) {
      cachedRawDraft = raw;
      cachedDraftSnapshot = parseDraft(raw);
    }
    return cachedDraftSnapshot;
  } catch {
    return cachedDraftSnapshot;
  }
}

function getServerDraftSnapshot(): DraftState {
  return INITIAL_DRAFT;
}

function subscribeDraft(listener: () => void): () => void {
  draftListeners.add(listener);
  return () => {
    draftListeners.delete(listener);
  };
}

function writeDraftState(next: DraftState) {
  const serialized = JSON.stringify(next);
  cachedRawDraft = serialized;
  cachedDraftSnapshot = next;
  try {
    window.sessionStorage.setItem(DRAFT_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
  for (const listener of draftListeners) {
    listener();
  }
}

function clearDraftState() {
  cachedRawDraft = null;
  cachedDraftSnapshot = INITIAL_DRAFT;
  try {
    window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  for (const listener of draftListeners) {
    listener();
  }
}

function isUnder18(dobIso: string, todayIso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dobIso)) return false;
  const [by, bm, bd] = dobIso.split("-").map(Number);
  const [ty, tm, td] = todayIso.split("-").map(Number);
  if (!by || !bm || !bd || !ty || !tm || !td) return false;
  let age = ty - by;
  if (tm < bm || (tm === bm && td < bd)) age -= 1;
  return age >= 0 && age < 18;
}

const selectClasses =
  "flex min-h-11 w-full rounded-md border border-input bg-background px-4 py-2 text-[15px] leading-[1.5] text-foreground transition-colors duration-150 ease-out focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 aria-invalid:border-destructive aria-invalid:ring-destructive";

export function MemberRegistrationForm({
  cellGroups,
  initialMinistryName,
  initialSource,
}: MemberRegistrationFormProps) {
  const todayIso = React.useMemo(() => getTodayKampalaIso(), []);

  const [step, setStep] = React.useState<StepNumber>(1);
  const [completedSteps, setCompletedSteps] = React.useState<number[]>([]);
  const draft = React.useSyncExternalStore(
    subscribeDraft,
    getClientDraftSnapshot,
    getServerDraftSnapshot,
  );

  // Sensitive / non-persisted fields: never saved to sessionStorage
  const [createAccount, setCreateAccount] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [website, setWebsite] = React.useState("");
  const [photoName, setPhotoName] = React.useState<string | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = React.useState<string | null>(null);

  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedRecord, setSubmittedRecord] = React.useState<{
    memberNumber: string;
    fullName: string;
    cellName: string;
    idempotencyKey: string;
  } | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const idempotencyKeyRef = React.useRef<string | null>(null);

  // Clean up preview blob URL on unmount or change
  React.useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  function updateField<K extends keyof DraftState>(key: K, value: DraftState[K]) {
    writeDraftState({ ...getClientDraftSnapshot(), [key]: value });
    setErrors((prev) => {
      if (!prev[key as FieldErrorKey]) return prev;
      const next = { ...prev };
      delete next[key as FieldErrorKey];
      return next;
    });
  }

  function focusFirstField(keys: FieldErrorKey[], nextErrors: FieldErrors) {
    for (const key of keys) {
      if (nextErrors[key]) {
        const el = document.getElementById(`join-${key}`);
        if (el instanceof HTMLElement) {
          el.focus();
        }
        return;
      }
    }
  }

  function validateStep(targetStep: StepNumber): boolean {
    if (targetStep === 1) {
      const res = MemberRegistrationStep1Schema.safeParse({
        fullName: draft.fullName,
        dateOfBirth: draft.dateOfBirth,
        gender: draft.gender || undefined,
        maritalStatus: draft.maritalStatus || undefined,
      });
      if (!res.success) {
        const nextErrors: FieldErrors = {};
        for (const issue of res.error.issues) {
          const key = issue.path[0] as FieldErrorKey | undefined;
          if (key && !nextErrors[key]) {
            nextErrors[key] =
              key === "gender"
                ? "Select your gender."
                : key === "maritalStatus"
                  ? "Select your marital status."
                  : issue.message;
          }
        }
        setErrors(nextErrors);
        focusFirstField(["fullName", "dateOfBirth", "gender", "maritalStatus"], nextErrors);
        return false;
      }
      setErrors({});
      return true;
    }

    if (targetStep === 2) {
      const res = MemberRegistrationStep2Schema.safeParse({
        phone: draft.phone,
        email: draft.email,
        residentialAddress: draft.residentialAddress,
      });
      if (!res.success) {
        const nextErrors: FieldErrors = {};
        for (const issue of res.error.issues) {
          const key = issue.path[0] as FieldErrorKey | undefined;
          if (key && !nextErrors[key]) {
            nextErrors[key] = issue.message;
          }
        }
        setErrors(nextErrors);
        focusFirstField(["phone", "email", "residentialAddress"], nextErrors);
        return false;
      }
      updateField("phone", res.data.phone);
      setErrors({});
      return true;
    }

    if (targetStep === 3) {
      const res = MemberRegistrationStep3Schema.safeParse({
        dateJoined: draft.dateJoined,
        cellGroup: draft.cellGroup || undefined,
      });
      const nextErrors: FieldErrors = {};
      if (!res.success) {
        for (const issue of res.error.issues) {
          const key = issue.path[0] as FieldErrorKey | undefined;
          if (key && !nextErrors[key]) {
            nextErrors[key] = issue.message;
          }
        }
      }
      if (
        !nextErrors.dateJoined &&
        draft.dateJoined &&
        draft.dateOfBirth &&
        draft.dateJoined < draft.dateOfBirth
      ) {
        nextErrors.dateJoined = "Date joined cannot be earlier than your date of birth.";
      }
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        focusFirstField(["dateJoined", "cellGroup"], nextErrors);
        return false;
      }
      setErrors({});
      return true;
    }

    return true;
  }

  function handleNext(nextStep: StepNumber) {
    if (!validateStep(step)) return;
    setCompletedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleStepJump(targetStep: StepNumber) {
    if (targetStep < step) {
      setErrors({});
      setStep(targetStep);
      return;
    }
    if (targetStep === step) return;
    // Only allow jumping forward if all prior steps are valid
    for (let s = 1; s < targetStep; s += 1) {
      if (!validateStep(s as StepNumber)) {
        setStep(s as StepNumber);
        return;
      }
    }
    setStep(targetStep);
  }

  function handlePhoneBlur() {
    if (draft.phone.trim() && isValidPhone(draft.phone)) {
      updateField("phone", normalizePhone(draft.phone));
    }
  }

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
      setErrors((prev) => ({
        ...prev,
        photo: "Please choose a JPG, PNG, or WebP image.",
      }));
      e.target.value = "";
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      setErrors((prev) => ({
        ...prev,
        photo: "Photo must be 5 MB or smaller.",
      }));
      e.target.value = "";
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.photo;
      return next;
    });
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    setPhotoPreviewUrl(URL.createObjectURL(file));
    setPhotoName(file.name);
  }

  function clearPhoto() {
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    setPhotoPreviewUrl(null);
    setPhotoName(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const parsed = MemberRegistrationSchema.safeParse({
      ...draft,
      gender: draft.gender || undefined,
      maritalStatus: draft.maritalStatus || undefined,
      cellGroup: draft.cellGroup || undefined,
      ministryInterest: initialMinistryName ?? "",
      source: initialSource,
      createAccount,
      password,
      confirmPassword,
      consent,
      website,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldErrorKey | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] =
            key === "gender"
              ? "Select your gender."
              : key === "maritalStatus"
                ? "Select your marital status."
                : issue.message;
        }
      }
      setErrors(nextErrors);
      setSubmitting(false);

      // Jump to earliest step containing an error
      if (
        nextErrors.fullName ||
        nextErrors.dateOfBirth ||
        nextErrors.gender ||
        nextErrors.maritalStatus
      ) {
        setStep(1);
        setTimeout(
          () => focusFirstField(["fullName", "dateOfBirth", "gender", "maritalStatus"], nextErrors),
          50,
        );
      } else if (nextErrors.phone || nextErrors.email || nextErrors.residentialAddress) {
        setStep(2);
        setTimeout(
          () => focusFirstField(["phone", "email", "residentialAddress"], nextErrors),
          50,
        );
      } else if (nextErrors.dateJoined || nextErrors.cellGroup) {
        setStep(3);
        setTimeout(() => focusFirstField(["dateJoined", "cellGroup"], nextErrors), 50);
      } else {
        setStep(4);
        setTimeout(
          () => focusFirstField(["password", "confirmPassword", "consent"], nextErrors),
          50,
        );
      }
      return;
    }

    // Generate idempotency key once per registration attempt
    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `demo-${Date.now()}`;
    }

    const matchedCell =
      cellGroups.find((c) => c.slug === parsed.data.cellGroup)?.name ??
      parsed.data.cellGroup;

    // Clear draft from sessionStorage on success
    clearDraftState();

    // Clear sensitive fields in memory
    setPassword("");
    setConfirmPassword("");
    setConsent(false);
    clearPhoto();

    // TODO(TBC: Q-05): Phase 4 backend will create a Member record with status `pending` (default) and return the real member number.
    setSubmittedRecord({
      memberNumber: "SJE-2026-DEMO01",
      fullName: parsed.data.fullName,
      cellName: matchedCell,
      idempotencyKey: idempotencyKeyRef.current,
    });
    setErrors({});
    setSubmitting(false);
    toast.success("Registration checked (preview mode).");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleReset() {
    idempotencyKeyRef.current = null;
    setSubmittedRecord(null);
    clearDraftState();
    setCreateAccount(false);
    setPassword("");
    setConfirmPassword("");
    setConsent(false);
    setCompletedSteps([]);
    setErrors({});
    setStep(1);
    clearPhoto();
  }

  const activeStepMeta = STEPS.find((s) => s.id === step) ?? STEPS[0];
  const minorHintVisible = isUnder18(draft.dateOfBirth, todayIso);
  const selectedCellName =
    cellGroups.find((c) => c.slug === draft.cellGroup)?.name ?? "Not chosen";

  if (submittedRecord) {
    return (
      <section
        role="status"
        aria-live="polite"
        className="flex max-w-[680px] flex-col gap-5 rounded-md border border-border bg-surface p-6 text-left md:p-8"
      >
        <div className="flex flex-col gap-1">
          <h2 className="font-heading text-[24px] font-semibold leading-[1.25] text-primary">
            You are registered (preview mode)
          </h2>
          <p className="text-[17px] leading-[1.6] text-foreground">
            Member number:{" "}
            <strong className="font-semibold tabular-nums">
              {submittedRecord.memberNumber}
            </strong>
          </p>
        </div>

        <p className="text-[15px] leading-[1.6] text-foreground text-pretty">
          Thank you, {submittedRecord.fullName}. Your registration details for the{" "}
          <strong>{submittedRecord.cellName}</strong> cell
          {initialMinistryName ? ` (with interest in ${initialMinistryName})` : ""} passed
          all validation checks.
        </p>

        {/* TODO(TBC: Q-05): Default member status is `pending` until Parish Office activates. */}
        <p className="text-[15px] leading-[1.6] text-muted-foreground text-pretty">
          This website is currently in Phase 1 frontend preview, so your details were
          not saved to the church database yet. Once the member management system opens
          in Phase 4, online registrations will be received by the Parish Office for
          confirmation.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild>
            <Link href="/program">See the weekly programme</Link>
          </Button>
          <Button type="button" variant="secondary" onClick={handleReset}>
            Register another member
          </Button>
        </div>
      </section>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left rail (desktop) / Top progress header (mobile) */}
      <div className="flex flex-col gap-5 text-left lg:col-span-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
            Register as a member
          </h1>
          <p className="text-[15px] font-semibold text-muted-foreground">
            Step {step} of 4: {activeStepMeta.title}
          </p>
          <Progress value={step * 25} aria-label={`Registration progress: step ${step} of 4`} />
        </div>

        {initialMinistryName ? (
          <div className="rounded-md border border-border bg-surface px-4 py-3 text-[14px] text-foreground">
            Ministry interest noted:{" "}
            <strong className="font-semibold text-primary">{initialMinistryName}</strong>
          </div>
        ) : null}

        {/* Mobile compact step bar */}
        <ol
          aria-label="Registration steps"
          className="grid grid-cols-4 gap-1 lg:hidden"
        >
          {STEPS.map((item) => {
            const isActive = item.id === step;
            const isDone = completedSteps.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleStepJump(item.id)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex min-h-11 w-full items-center justify-start border-b-2 py-2 text-left text-[13px] font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                    isActive
                      ? "border-primary text-primary"
                      : isDone
                        ? "border-primary/40 text-foreground"
                        : "border-border text-muted-foreground"
                  }`}
                >
                  <span className="truncate">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Desktop vertical step rail */}
        <ol
          aria-label="Registration steps"
          className="hidden flex-col divide-y divide-border border-y border-border lg:flex"
        >
          {STEPS.map((item) => {
            const isActive = item.id === step;
            const isDone = completedSteps.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleStepJump(item.id)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex min-h-12 w-full items-center justify-between py-3 text-left text-[15px] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                    isActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <span>
                    <span className="tabular-nums">{item.id}.</span> {item.title}
                  </span>
                  {isDone && !isActive ? (
                    <Check className="size-4 text-primary" aria-hidden="true" />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ol>

        <p className="text-[14px] leading-[1.5] text-muted-foreground">
          No login account is required to register as a member. Your progress is kept
          in this browser tab until you submit.
        </p>
      </div>

      {/* Main form column */}
      <div className="lg:col-span-8">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 text-left">
          {/* Honeypot field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="join-website">Website</label>
            <input
              id="join-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <Alert>
            <AlertTitle>Website preview mode</AlertTitle>
            <AlertDescription>
              You can walk through all four steps of member registration now. Live
              database registration connects in Phase 4.
            </AlertDescription>
          </Alert>

          {/* STEP 1: About you */}
          {step === 1 ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="join-fullName">Full name</Label>
                <Input
                  id="join-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={draft.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "join-fullName-error" : undefined}
                  required
                />
                {errors.fullName ? (
                  <p id="join-fullName-error" className="text-[14px] text-destructive">
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="join-dateOfBirth">Date of birth</Label>
                <Input
                  id="join-dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  max={todayIso}
                  value={draft.dateOfBirth}
                  onChange={(e) => updateField("dateOfBirth", e.target.value)}
                  aria-invalid={Boolean(errors.dateOfBirth)}
                  aria-describedby={
                    errors.dateOfBirth ? "join-dateOfBirth-error" : undefined
                  }
                  required
                />
                {errors.dateOfBirth ? (
                  <p id="join-dateOfBirth-error" className="text-[14px] text-destructive">
                    {errors.dateOfBirth}
                  </p>
                ) : null}
                {/* TODO(TBC: Q-06): Confirm minimum self-registration age and parent/guardian consent flow with Parish Office. */}
                {minorHintVisible ? (
                  <p className="text-[14px] leading-[1.5] text-muted-foreground">
                    If you are under 18, please enter a parent or guardian&apos;s phone
                    number in the next step.
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="join-gender">Gender</Label>
                  <select
                    id="join-gender"
                    name="gender"
                    value={draft.gender}
                    onChange={(e) =>
                      updateField(
                        "gender",
                        e.target.value as DraftState["gender"],
                      )
                    }
                    aria-invalid={Boolean(errors.gender)}
                    aria-describedby={errors.gender ? "join-gender-error" : undefined}
                    className={selectClasses}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="FEMALE">Female</option>
                    <option value="MALE">Male</option>
                  </select>
                  {errors.gender ? (
                    <p id="join-gender-error" className="text-[14px] text-destructive">
                      {errors.gender}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="join-maritalStatus">Marital status</Label>
                  <select
                    id="join-maritalStatus"
                    name="maritalStatus"
                    value={draft.maritalStatus}
                    onChange={(e) =>
                      updateField(
                        "maritalStatus",
                        e.target.value as DraftState["maritalStatus"],
                      )
                    }
                    aria-invalid={Boolean(errors.maritalStatus)}
                    aria-describedby={
                      errors.maritalStatus ? "join-maritalStatus-error" : undefined
                    }
                    className={selectClasses}
                    required
                  >
                    <option value="">Select marital status</option>
                    <option value="SINGLE">Single</option>
                    <option value="MARRIED">Married</option>
                    <option value="DIVORCED">Divorced</option>
                    <option value="WIDOWED">Widowed</option>
                  </select>
                  {errors.maritalStatus ? (
                    <p
                      id="join-maritalStatus-error"
                      className="text-[14px] text-destructive"
                    >
                      {errors.maritalStatus}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="pt-2">
                <Button type="button" onClick={() => handleNext(2)}>
                  Continue
                </Button>
              </div>
            </div>
          ) : null}

          {/* STEP 2: Contact */}
          {step === 2 ? (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="join-phone">Phone number</Label>
                  <Input
                    id="join-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="0755 094626 or +256..."
                    value={draft.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    onBlur={handlePhoneBlur}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "join-phone-error" : "join-phone-hint"}
                    required
                  />
                  {errors.phone ? (
                    <p id="join-phone-error" className="text-[14px] text-destructive">
                      {errors.phone}
                    </p>
                  ) : (
                    <p id="join-phone-hint" className="text-[13px] text-muted-foreground">
                      Ugandan numbers are formatted automatically to +256.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="join-email">Email address (optional)</Label>
                  <Input
                    id="join-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={draft.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "join-email-error" : "join-email-hint"}
                  />
                  {errors.email ? (
                    <p id="join-email-error" className="text-[14px] text-destructive">
                      {errors.email}
                    </p>
                  ) : (
                    <p id="join-email-hint" className="text-[13px] text-muted-foreground">
                      Needed only if you choose to create a login account.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="join-residentialAddress">
                  Residential address (optional)
                </Label>
                <p id="join-address-hint" className="text-[14px] text-muted-foreground">
                  Village and zone
                </p>
                <Textarea
                  id="join-residentialAddress"
                  name="residentialAddress"
                  rows={3}
                  placeholder="Village and zone"
                  value={draft.residentialAddress}
                  onChange={(e) => updateField("residentialAddress", e.target.value)}
                  aria-invalid={Boolean(errors.residentialAddress)}
                  aria-describedby={
                    errors.residentialAddress
                      ? "join-residentialAddress-error"
                      : "join-address-hint"
                  }
                />
                {errors.residentialAddress ? (
                  <p
                    id="join-residentialAddress-error"
                    className="text-[14px] text-destructive"
                  >
                    {errors.residentialAddress}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button type="button" onClick={() => handleNext(3)}>
                  Continue
                </Button>
              </div>
            </div>
          ) : null}

          {/* STEP 3: Church life */}
          {step === 3 ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="join-dateJoined">Date joined</Label>
                <Input
                  id="join-dateJoined"
                  name="dateJoined"
                  type="date"
                  max={todayIso}
                  value={draft.dateJoined}
                  onChange={(e) => updateField("dateJoined", e.target.value)}
                  aria-invalid={Boolean(errors.dateJoined)}
                  aria-describedby={
                    errors.dateJoined ? "join-dateJoined-error" : "join-dateJoined-hint"
                  }
                  required
                />
                {errors.dateJoined ? (
                  <p id="join-dateJoined-error" className="text-[14px] text-destructive">
                    {errors.dateJoined}
                  </p>
                ) : (
                  <p id="join-dateJoined-hint" className="text-[13px] text-muted-foreground">
                    An approximate date is fine if you have worshipped with us for years.
                  </p>
                )}
              </div>

              <fieldset
                id="join-cellGroup"
                tabIndex={-1}
                className="flex flex-col gap-3"
                aria-invalid={Boolean(errors.cellGroup)}
                aria-describedby={errors.cellGroup ? "join-cellGroup-error" : undefined}
              >
                <legend className="text-[15px] font-semibold text-foreground">
                  Cell (zone)
                </legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {cellGroups.map((cell) => {
                    const checked = draft.cellGroup === cell.slug;
                    return (
                      <label
                        key={cell.id}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors duration-150 ease-out ${
                          checked
                            ? "border-primary bg-surface"
                            : "border-border bg-background hover:bg-surface/60"
                        }`}
                      >
                        <input
                          type="radio"
                          name="cellGroup"
                          value={cell.slug}
                          checked={checked}
                          onChange={() =>
                            updateField(
                              "cellGroup",
                              cell.slug as DraftState["cellGroup"],
                            )
                          }
                          className="size-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                        <span className="text-[16px] font-medium text-foreground">
                          {cell.name}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.cellGroup ? (
                  <p id="join-cellGroup-error" className="text-[14px] text-destructive">
                    {errors.cellGroup}
                  </p>
                ) : null}
              </fieldset>

              <div className="flex items-center gap-3 pt-2">
                <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button type="button" onClick={() => handleNext(4)}>
                  Continue
                </Button>
              </div>
            </div>
          ) : null}

          {/* STEP 4: Finish */}
          {step === 4 ? (
            <div className="flex flex-col gap-6">
              {/* Profile photo (optional) */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="join-photo">Profile photo (optional)</Label>
                <div className="flex flex-col gap-3 rounded-md border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    {photoPreviewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photoPreviewUrl}
                        alt="Selected profile preview"
                        className="size-12 rounded-md border border-border object-cover"
                      />
                    ) : (
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
                        <Upload className="size-5" aria-hidden="true" />
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-[15px] text-foreground">
                        {photoName ?? "No photo chosen"}
                      </span>
                      <span className="text-[13px] text-muted-foreground">
                        JPG, PNG, or WebP up to 5 MB.
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      id="join-photo"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {photoName ? "Change photo" : "Choose photo"}
                    </Button>
                    {photoName ? (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={clearPhoto}
                        aria-label="Remove chosen photo"
                      >
                        <X className="size-4" aria-hidden="true" />
                      </Button>
                    ) : null}
                  </div>
                </div>
                {errors.photo ? (
                  <p className="text-[14px] text-destructive">{errors.photo}</p>
                ) : null}
              </div>

              {/* Optional login account */}
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="join-createAccount"
                    checked={createAccount}
                    onCheckedChange={(checked) => {
                      const next = checked === true;
                      setCreateAccount(next);
                      if (!next) {
                        setPassword("");
                        setConfirmPassword("");
                        setErrors((prev) => {
                          const copy = { ...prev };
                          delete copy.password;
                          delete copy.confirmPassword;
                          return copy;
                        });
                      }
                    }}
                    className="mt-0.5"
                  />
                  <div className="flex flex-col gap-0.5">
                    <Label htmlFor="join-createAccount" className="cursor-pointer">
                      Create a login account (optional)
                    </Label>
                    <p className="text-[14px] text-muted-foreground">
                      Lets you update your profile and view your giving statements later.
                      Requires an email address.
                    </p>
                  </div>
                </div>

                {createAccount ? (
                  <div className="flex flex-col gap-4 border-l-2 border-border pl-4">
                    {!draft.email.trim() ? (
                      <p className="text-[14px] text-destructive">
                        You left email blank in Step 2.{" "}
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="font-semibold underline underline-offset-4 cursor-pointer"
                        >
                          Add your email in Contact
                        </button>
                        .
                      </p>
                    ) : null}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="join-password">Password</Label>
                        <Input
                          id="join-password"
                          name="password"
                          type="password"
                          autoComplete="new-password"
                          placeholder="At least 8 characters"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          aria-invalid={Boolean(errors.password)}
                          aria-describedby={
                            errors.password ? "join-password-error" : undefined
                          }
                        />
                        {errors.password ? (
                          <p
                            id="join-password-error"
                            className="text-[14px] text-destructive"
                          >
                            {errors.password}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="join-confirmPassword">Confirm password</Label>
                        <Input
                          id="join-confirmPassword"
                          name="confirmPassword"
                          type="password"
                          autoComplete="new-password"
                          placeholder="Re-enter password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          aria-invalid={Boolean(errors.confirmPassword)}
                          aria-describedby={
                            errors.confirmPassword
                              ? "join-confirmPassword-error"
                              : undefined
                          }
                        />
                        {errors.confirmPassword ? (
                          <p
                            id="join-confirmPassword-error"
                            className="text-[14px] text-destructive"
                          >
                            {errors.confirmPassword}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Compact review summary */}
              <div className="flex flex-col gap-3 rounded-md border border-border bg-surface p-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-heading text-[18px] font-semibold text-primary">
                    Check your details
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[14px] font-semibold text-primary underline underline-offset-4 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-[14px] sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">Name</dt>
                    <dd className="font-semibold text-foreground">
                      {draft.fullName || "Not entered"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Phone</dt>
                    <dd className="font-semibold text-foreground tabular-nums">
                      {draft.phone || "Not entered"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Date joined</dt>
                    <dd className="font-semibold text-foreground tabular-nums">
                      {draft.dateJoined ? formatDate(draft.dateJoined) : "Not entered"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Cell</dt>
                    <dd className="font-semibold text-foreground">{selectedCellName}</dd>
                  </div>
                </dl>
              </div>

              {/* Newsletter (unticked by default) */}
              <div className="flex items-start gap-3">
                <Checkbox
                  id="join-newsletter"
                  checked={draft.newsletter}
                  onCheckedChange={(checked) =>
                    updateField("newsletter", checked === true)
                  }
                  className="mt-0.5"
                />
                <Label
                  htmlFor="join-newsletter"
                  className="cursor-pointer font-normal leading-[1.5]"
                >
                  Receive the parish newsletter by email
                </Label>
              </div>

              {/* Required Data Protection Consent — TODO(TBC: Q-11) */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="join-consent"
                    checked={consent}
                    onCheckedChange={(checked) => {
                      setConsent(checked === true);
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.consent;
                        return copy;
                      });
                    }}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "join-consent-error" : undefined}
                    className="mt-0.5"
                  />
                  <Label
                    htmlFor="join-consent"
                    className="cursor-pointer font-normal leading-[1.5]"
                  >
                    I consent to St. John&apos;s Parish Church, Entebbe storing my
                    membership details for parish records and pastoral care, as described
                    in the{" "}
                    <Link
                      href="/privacy"
                      className="font-semibold text-primary underline underline-offset-4"
                    >
                      Privacy Policy
                    </Link>
                    . (Required)
                  </Label>
                </div>
                {errors.consent ? (
                  <p id="join-consent-error" className="text-[14px] text-destructive">
                    {errors.consent}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Button type="button" variant="secondary" onClick={() => setStep(3)}>
                  Back
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Checking..." : "Register"}
                </Button>
              </div>
            </div>
          ) : null}
        </form>
      </div>
    </div>
  );
}
