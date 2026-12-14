"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import React from "react";
import { supabase } from "@/lib/supabase";
import { createReferralFromRegistration } from "@/lib/affiliate/api";
import { readAffiliateRefCookie, writeAffiliateRef } from "@/lib/affiliate/refCookie";
import { getUtmAttribution } from "@/lib/attribution/utmStorage";
import { leadTrackingFields, newEventId, trackConversion } from "@/lib/tracking/track";
import { DIAL_CODES, SEARCH_NAMES } from "@/lib/dialCodes";
import Select from "@/components/ui/consultation/Select";

interface RegisterFormProps {
  onStepChange?: (step: number) => void;
  onSubmitSuccess?: () => void;
  hideInternalSuccess?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Theme per step                                                     */
/* ------------------------------------------------------------------ */

const STEP_THEME = [
  { accent: "#4F7DEB", deep: "#2954C7", bg: "#EBF3FF", shadow: "rgba(79,125,235,0.28)",  label: "You"         },
  { accent: "#D89218", deep: "#A86E0E", bg: "#FFF8E5", shadow: "rgba(216,146,24,0.28)",  label: "Goal"        },
  { accent: "#4FBFA8", deep: "#2F9D85", bg: "#EDFAF7", shadow: "rgba(79,191,168,0.28)",  label: "Finish"      },
] as const;

type StepTheme = typeof STEP_THEME[number];

/* ------------------------------------------------------------------ */
/*  Types & data                                                       */
/* ------------------------------------------------------------------ */

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  dialCode: string;
  phone: string;
  city: string;
  countries: string[];
  intake: string;
  field: string;
  education: string;
  hearAbout: string;
  hearAboutReferrer: string;
  hearAboutSocial: string;
};

const INITIAL: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  dialCode: "NP",
  phone: "",
  city: "",
  countries: [],
  intake: "",
  field: "",
  education: "",
  hearAbout: "",
  hearAboutReferrer: "",
  hearAboutSocial: "",
};

// Exact national number lengths for the most common countries; any other country accepts 7–15 digits
const EXACT_DIGITS: Record<string, number> = {
  NP: 10, IN: 10, BD: 10, ZM: 9, GB: 10, US: 10, AU: 9, CA: 10, NZ: 9, DE: 11, AE: 9,
};
const MIN_DIGITS = 7;
const MAX_DIGITS = 15;

const dialSpec = (key: string) => {
  const d = DIAL_CODES.find((c) => c.key === key) ?? DIAL_CODES[0];
  return { ...d, digits: EXACT_DIGITS[d.key] as number | undefined };
};
const isPhoneComplete = (key: string, phone: string) => {
  const n = phone.replace(/\D/g, "").length;
  const exact = dialSpec(key).digits;
  return exact ? n === exact : n >= MIN_DIGITS && n <= MAX_DIGITS;
};

const DIAL_OPTIONS = DIAL_CODES.map((d) => ({
  label: `${d.label.split(" ")[0]} ${d.country} (${d.dial})`,
  value: d.key,
  keywords: [d.key, ...(SEARCH_NAMES[d.key] ?? [])],
}));

const phoneDigits = (s: string) => s.replace(/\D/g, "");

const COUNTRIES = [
  "🇬🇧 UK", "🇺🇸 USA", "🇨🇦 Canada", "🇦🇺 Australia",
  "🇮🇳 India", "🇩🇪 Germany", "🇫🇮 Finland", "🇸🇪 Sweden",
  "🇳🇿 New Zealand", "🇫🇷 France", "🇳🇵 Nepal", "🌍 Other",
];

const STUDY_LEVELS = [
  "Undergraduate",
  "Postgraduate",
  "Doctorate / PhD",
  "Diploma / Certificate",
  "Foundation Year",
];

const FIELDS = [
  "Engineering & Technology",
  "Allied Health Sciences",
  "Humanities & Social Sciences",
  "Business & Management",
  "Law & Legal Studies",
  "Architecture & Design",
  "Applied Sciences",
  "Medical & Pharmacy",
];

const HEAR_OPTIONS = ["Student referral", "Social media", "Seminar / Event", "Direct / Google", "Promoter", "Branch", "Employee"] as const;
/** Options that ask for a name (typed into hearAboutReferrer) and send it as "<Option>: <name>". */
const HEAR_NAME_OPTIONS = {
  "Promoter": { label: "Promoter's name", placeholder: "Enter their full name" },
  "Branch": { label: "Which branch?", placeholder: "Enter the branch name" },
  "Employee": { label: "Employee's name", placeholder: "Enter their full name" },
} as const;
type HearNameOption = keyof typeof HEAR_NAME_OPTIONS;
const isHearNameOption = (v: string): v is HearNameOption => v in HEAR_NAME_OPTIONS;
const SOCIAL_OPTIONS = ["Facebook", "Instagram", "TikTok", "LinkedIn"] as const;

/* ------------------------------------------------------------------ */
/*  Validation                                                         */
/* ------------------------------------------------------------------ */

function isStepValid(step: number, form: FormData): boolean {
  if (step === 0)
    return (
      form.firstName.trim().length >= 2 &&
      /^\S+@\S+\.\S+$/.test(form.email.trim()) &&
      isPhoneComplete(form.dialCode, form.phone) &&
      form.city.trim().length >= 2
    );
  if (step === 1) {
    return form.countries.length >= 1 && form.countries.length <= 3 &&
           form.education.trim().length >= 2 &&
           form.field.trim().length >= 2;
  }
  if (step === 2) {
    if (!form.hearAbout) return false;
    if ((form.hearAbout === "Student referral" || isHearNameOption(form.hearAbout)) && form.hearAboutReferrer.trim().length < 2) return false;
    if (form.hearAbout === "Social media" && !form.hearAboutSocial) return false;
    return true;
  }
  return false;
}

function fieldError(field: keyof FormData, form: FormData): string | null {
  if (field === "firstName" && form.firstName.length > 0 && form.firstName.trim().length < 2)
    return "Please enter your first name.";
  if (field === "email" && form.email.length > 0 && !/^\S+@\S+\.\S+$/.test(form.email.trim()))
    return "Please enter a valid email address.";
  if (field === "phone" && form.phone.length > 0) {
    const spec = dialSpec(form.dialCode);
    if (!isPhoneComplete(form.dialCode, form.phone))
      return spec.digits
        ? `${spec.country} numbers must be ${spec.digits} digits.`
        : `Please enter a valid ${spec.country} phone number.`;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/*  Step indicator — labeled pills with animated connector             */
/* ------------------------------------------------------------------ */

function StepIndicator({ step }: { step: number }) {
  return (
    <div className="flex items-start mb-8">
      {STEP_THEME.map((s, i) => {
        const done   = i < step;
        const active = i === step;
        return (
          <div key={i} className="flex items-start" style={{ flex: i < 2 ? "1" : "none" }}>
            {/* Dot + label */}
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <motion.div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold"
                animate={{
                  background: done ? s.accent : active ? s.accent : "#E8ECF4",
                  boxShadow: active ? `0 0 0 4px ${s.bg}, 0 0 0 5px ${s.accent}40` : "none",
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ color: done || active ? "#FFFFFF" : "#9CA3AF" }}
              >
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.svg key="check" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                      className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </motion.svg>
                  ) : (
                    <motion.span key="num" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{i + 1}</motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
              <span className="text-[10px] font-bold uppercase tracking-[0.1em]"
                style={{ color: active ? s.accent : done ? s.accent + "99" : "#C4CDD6" }}>
                {s.label}
              </span>
            </div>

            {/* Connector line */}
            {i < 2 && (
              <div className="flex-1 h-[2px] mx-2 mt-[13px] rounded-full overflow-hidden" style={{ background: "#E8ECF4" }}>
                <motion.div
                  className="h-full rounded-full"
                  animate={{ width: i < step ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ background: `linear-gradient(90deg, ${STEP_THEME[i].accent}, ${STEP_THEME[i + 1].accent})` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TextField — inline green ✓ + theme-aware focus border             */
/* ------------------------------------------------------------------ */

type FieldProps = {
  label: string;
  name: keyof FormData;
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (v: string) => void;
  error: string | null;
  autoComplete?: string;
  isValid?: boolean;
  theme: StepTheme;
};

function TextField({ label, name, type = "text", value, placeholder, onChange, error, autoComplete, isValid, theme }: FieldProps) {
  const [touched, setTouched] = useState(false);
  const showError = touched && !!error;
  const showValid = isValid && !showError;

  return (
    <label className="block">
      <span className="block text-[12px] font-bold uppercase tracking-[0.12em] mb-2" style={{ color: "#0D1282" }}>
        {label}
      </span>
      <div className="relative">
        <input
          name={name}
          type={type}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder={placeholder}
          className="w-full rounded-xl px-4 py-3 pr-10 text-[14px] outline-none transition-all duration-200"
          style={{
            background: showValid ? theme.bg : "#FFFFFF",
            border: `1.5px solid ${showError ? "#E04562" : showValid ? theme.accent : "#E0E6F2"}`,
            color: "#0D1282",
          }}
          onFocus={(e) => {
            if (!showError && !showValid) e.currentTarget.style.borderColor = theme.accent;
          }}
          onBlurCapture={(e) => {
            if (!showError && !showValid) e.currentTarget.style.borderColor = "#E0E6F2";
          }}
        />
        <AnimatePresence>
          {showValid && (
            <motion.span key="valid-check"
              initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke={theme.accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      {showError && (
        <span className="block mt-1.5 text-[12px] font-medium" style={{ color: "#E04562" }}>{error}</span>
      )}
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  ChipPicker — gradient selection + spring + checkmark + theme      */
/* ------------------------------------------------------------------ */

function ChipPicker({
  label,
  helper,
  options,
  value,
  onChange,
  multi = false,
  max,
  theme,
  grid = false,
}: {
  label: string;
  helper?: string;
  options: string[];
  value: string | string[];
  onChange: (v: string | string[]) => void;
  multi?: boolean;
  max?: number;
  theme: StepTheme;
  grid?: boolean;
}) {
  const isSelected = (opt: string) => multi ? (value as string[]).includes(opt) : value === opt;

  const handleToggle = (opt: string) => {
    if (multi) {
      const current = value as string[];
      if (current.includes(opt)) {
        onChange(current.filter((c) => c !== opt));
      } else {
        if (max && current.length >= max) return;
        onChange([...current, opt]);
      }
    } else {
      onChange(opt);
    }
  };

  return (
    <div>
      <div className="flex items-baseline justify-between mb-2.5">
        <span className="text-[12px] font-bold uppercase tracking-[0.12em]" style={{ color: "#0D1282" }}>{label}</span>
        {helper && <span className="text-[11px]" style={{ color: "#5C7189" }}>{helper}</span>}
      </div>
      <div className={grid ? "grid grid-cols-2 gap-2" : "flex flex-wrap gap-2"}>
        {options.map((opt) => {
          const selected = isSelected(opt);
          return (
            <motion.button
              key={opt}
              type="button"
              onClick={() => handleToggle(opt)}
              whileTap={{ scale: 0.92 }}
              animate={selected ? { scale: [1, 1.06, 1] } : { scale: 1 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`font-semibold flex items-center gap-1.5 transition-all duration-200 ${grid ? "rounded-2xl text-[12.5px] px-2.5 py-1.5 justify-center whitespace-nowrap" : "rounded-full text-[13px] px-4 py-2"}`}
              style={{
                background: selected ? "#FDED22" : "#FFFFFF",
                color: selected ? "#001353" : "#374151",
                border: `1.5px solid ${selected ? "#FDED22" : "#E0E6F2"}`,
                boxShadow: selected ? "0 4px 14px rgba(253,237,34,0.45)" : "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <AnimatePresence>
                {selected && (
                  <motion.svg key="chip-check"
                    initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 13 }} exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    viewBox="0 0 24 24" fill="none" stroke="#001353" strokeWidth="3"
                    strokeLinecap="round" strokeLinejoin="round"
                    style={{ height: 13, flexShrink: 0 }}
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </motion.svg>
                )}
              </AnimatePresence>
              {opt}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step views                                                         */
/* ------------------------------------------------------------------ */

function StepHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <motion.h3 key={title}
        initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="text-[20px] md:text-[22px] font-bold mb-1"
        style={{ color: "#0D1282", fontFamily: "var(--font-rubik), sans-serif" }}
      >
        {title}
      </motion.h3>
      <p className="text-[13px]" style={{ color: "#5C7189" }}>{subtitle}</p>
    </div>
  );
}

function Step1({ form, set, theme }: { form: FormData; set: (p: Partial<FormData>) => void; theme: StepTheme }) {
  return (
    <div>
      <StepHeading title="Tell us about yourself" subtitle="Quick basics — under 30 seconds." />
      <div className="space-y-4">
        {/* First + Last name side by side */}
        <div className="grid grid-cols-2 gap-3">
          <TextField label="First name" name="firstName" value={form.firstName} placeholder="First name"
            autoComplete="given-name" onChange={(v) => set({ firstName: v })}
            error={fieldError("firstName", form)} isValid={form.firstName.trim().length >= 2} theme={theme} />
          <TextField label="Last name" name="lastName" value={form.lastName} placeholder="Last name"
            autoComplete="family-name" onChange={(v) => set({ lastName: v })}
            error={null} isValid={form.lastName.trim().length >= 1} theme={theme} />
        </div>
        <TextField label="Email" name="email" type="email" value={form.email} placeholder="you@example.com"
          autoComplete="email" onChange={(v) => set({ email: v })}
          error={fieldError("email", form)} isValid={/^\S+@\S+\.\S+$/.test(form.email.trim())} theme={theme} />
        {/* Phone with dial code selector */}
        <div>
          <span className="block text-[12px] font-bold uppercase tracking-[0.12em] mb-2" style={{ color: "#0D1282" }}>Phone</span>
          <div className="flex gap-2">
            <div className="w-[124px] flex-shrink-0">
              <Select
                id="register-dial-code"
                ariaLabel="Country code"
                value={form.dialCode}
                onChange={(key) => {
                  const nextMax = dialSpec(key).digits ?? MAX_DIGITS;
                  set({ dialCode: key, phone: phoneDigits(form.phone).slice(0, nextMax) });
                }}
                options={DIAL_OPTIONS}
                placeholder="+"
                searchable
                searchPlaceholder="Search country or code"
                buttonLabel={(o) => dialSpec(o.value).label}
                minListWidth={300}
              />
            </div>
            <div className="relative flex-1">
              {(() => {
                const spec = dialSpec(form.dialCode);
                const maxDigits = spec.digits ?? MAX_DIGITS;
                const isComplete = isPhoneComplete(form.dialCode, form.phone);
                return (
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={form.phone}
                    onChange={(e) => {
                      const next = phoneDigits(e.target.value).replace(/^0+/, "");
                      set({ phone: next.slice(0, maxDigits) });
                    }}
                    maxLength={maxDigits}
                    placeholder={spec.digits ? "x".repeat(spec.digits) : "Phone number"}
                    autoComplete="tel-national"
                    className="w-full rounded-xl px-4 py-3 text-[14px] outline-none transition-all duration-200"
                    style={{
                      border: `1.5px solid ${fieldError("phone", form) && form.phone.length > 0 ? "#E04562" : isComplete ? theme.accent : "#E0E6F2"}`,
                      color: "#0D1282",
                      background: isComplete ? theme.bg : "#FFFFFF",
                    }}
                  />
                );
              })()}
            </div>
          </div>
          {fieldError("phone", form) && form.phone.length > 0 && (
            <span className="block mt-1.5 text-[12px] font-medium" style={{ color: "#E04562" }}>{fieldError("phone", form)}</span>
          )}
        </div>
        <TextField label="Your city" name="city" value={form.city} placeholder="e.g. Kathmandu"
          autoComplete="address-level2" onChange={(v) => set({ city: v })}
          error={null} isValid={form.city.trim().length >= 2} theme={theme} />
      </div>
    </div>
  );
}

const STEP2_HEADINGS = [
  { greeting: (name: string) => name ? `Hello ${name},` : "Hello,", title: "where do you want to study?",      subtitle: "Pick your destination" },
  { greeting: (name: string) => name ? `And ${name},`   : "And,",   title: "what level are you aiming for?",  subtitle: "" },
  { greeting: (name: string) => name ? `And ${name},`   : "And,",   title: "what do you want to study?",      subtitle: "" },
];

function Step2({
  form, set, theme, subStep, firstName,
}: {
  form: FormData;
  set: (p: Partial<FormData>) => void;
  theme: StepTheme;
  subStep: number;
  firstName: string;
}) {
  const heading = STEP2_HEADINGS[subStep];

  return (
    <div>
      {/* Sub-step progress bar — 3 bars */}
      <div className="flex gap-1.5 mb-5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="h-1 rounded-full flex-1"
            animate={{ background: i <= subStep ? theme.accent : "#E0E6F2" }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      <div className="mb-5">
        <motion.div
          key={subStep}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[15px] font-semibold mb-0.5" style={{ color: "#5C7189" }}>
            {heading.greeting(firstName)}
          </p>
          <h3
            className="text-[20px] md:text-[22px] font-bold mb-1"
            style={{ color: "#0D1282", fontFamily: "var(--font-rubik), sans-serif" }}
          >
            {heading.title}
          </h3>
        </motion.div>
        {heading.subtitle && (
          <p className="text-[13px]" style={{ color: "#5C7189" }}>{heading.subtitle}</p>
        )}
      </div>

      <AnimatePresence mode="wait">
        {subStep === 0 && (
          <motion.div
            key="countries"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChipPicker
              label="Destinations"
              options={COUNTRIES} value={form.countries}
              onChange={(v) => set({ countries: v as string[] })}
              multi max={3} theme={theme}
            />
          </motion.div>
        )}

        {subStep === 1 && (
          <motion.div
            key="education"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChipPicker
              label="Level of study" options={STUDY_LEVELS} value={form.education}
              onChange={(v) => set({ education: v as string })}
              theme={theme} grid
            />
          </motion.div>
        )}

        {subStep === 2 && (
          <motion.div
            key="field"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChipPicker
              label="Field of study" options={FIELDS} value={form.field}
              onChange={(v) => set({ field: v as string })}
              theme={theme} grid
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** One "Where did you hear about us?" option button (same look as the original four). */
function HearOptionButton({ opt, icon, selected, onPick }: { opt: string; icon: React.ReactNode; selected: boolean; onPick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onPick}
      whileTap={{ scale: 0.95 }}
      animate={selected ? { scale: [1, 1.03, 1] } : { scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl px-3 py-3.5 text-[13px] font-semibold text-left transition-all duration-200"
      style={{
        background: selected ? "#FDED22" : "#FFFFFF",
        color: selected ? "#001353" : "#374151",
        border: `1.5px solid ${selected ? "#e8d800" : "#E0E6F2"}`,
        boxShadow: selected ? "0 4px 16px rgba(253,237,34,0.40)" : "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      <div className="flex items-center gap-2">
        <span style={{ color: selected ? "#001353" : "#9CA3AF" }}>{icon}</span>
        <span className="leading-tight">{opt}</span>
        <AnimatePresence>
          {selected && (
            <motion.svg key="check" className="ml-auto flex-shrink-0"
              initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.18 }}
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#001353" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>
    </motion.button>
  );
}

/** The yellow name panel under a selected option (same as "Who referred you?"). */
function HearNamePanel({ id, label, placeholder, value, onChange }: { id: string; label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ overflow: "hidden" }}
    >
      <div className="rounded-xl overflow-hidden" style={{ border: "1.5px solid #E8D800", background: "#FFFDE7" }}>
        <div className="flex items-center gap-2 px-3 pt-2.5 pb-1">
          <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="#A86E0E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span className="text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "#A86E0E" }}>{label}</span>
        </div>
        <div className="px-2 pb-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            autoFocus
            className="w-full rounded-lg px-3 py-2.5 text-[14px] outline-none transition-all duration-200"
            style={{
              border: `1.5px solid ${value.trim().length >= 2 ? "#e8d800" : "#F0E68C"}`,
              color: "#0D1282",
              background: "#FFFFFF",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

const HEAR_NEW_ICONS: Record<HearNameOption, React.ReactNode> = {
  "Promoter": (
    <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  ),
  "Branch": (
    <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
    </svg>
  ),
  "Employee": (
    <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
};

function Step3({ form, set, firstName, theme }: { form: FormData; set: (p: Partial<FormData>) => void; firstName: string; theme: StepTheme }) {
  return (
    <div>
      <StepHeading
        title={firstName ? `Almost done, ${firstName}!` : "Almost done"}
        subtitle="One quick tap and a counselor will reach out."
      />
      <div className="mt-2 pb-2 space-y-2">
        <span className="block text-[12px] font-bold uppercase tracking-[0.12em] mb-3" style={{ color: "#0D1282" }}>
          Where did you hear about us?
        </span>

        {/* Row 1: Student referral + Social media */}
        <div className="grid grid-cols-2 gap-2">
          {([
            {
              opt: "Student referral" as const,
              icon: (
                <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
            },
            {
              opt: "Social media" as const,
              icon: (
                <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              ),
            },
          ] as const).map(({ opt, icon }) => {
            const selected = form.hearAbout === opt;
            return (
              <motion.button
                key={opt}
                type="button"
                onClick={() => set({ hearAbout: opt, hearAboutReferrer: "", hearAboutSocial: "" })}
                whileTap={{ scale: 0.95 }}
                animate={selected ? { scale: [1, 1.03, 1] } : { scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl px-3 py-3.5 text-[13px] font-semibold text-left transition-all duration-200"
                style={{
                  background: selected ? "#FDED22" : "#FFFFFF",
                  color: selected ? "#001353" : "#374151",
                  border: `1.5px solid ${selected ? "#e8d800" : "#E0E6F2"}`,
                  boxShadow: selected ? "0 4px 16px rgba(253,237,34,0.40)" : "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span style={{ color: selected ? "#001353" : "#9CA3AF" }}>{icon}</span>
                  <span className="leading-tight">{opt}</span>
                  <AnimatePresence>
                    {selected && (
                      <motion.svg key="check" className="ml-auto flex-shrink-0"
                        initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }}
                        transition={{ duration: 0.18 }}
                        width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#001353" strokeWidth="3"
                        strokeLinecap="round" strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </motion.svg>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Conditional inputs — slot between row 1 and row 2 */}
        <AnimatePresence initial={false}>
          {form.hearAbout === "Student referral" && (
            <motion.div
              key="referrer-input"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
            <div
              className="rounded-xl overflow-hidden"
              style={{ border: "1.5px solid #E8D800", background: "#FFFDE7" }}
            >
              <div className="flex items-center gap-2 px-3 pt-2.5 pb-1">
                <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="#A86E0E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span className="text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "#A86E0E" }}>Who referred you?</span>
              </div>
              <div className="px-2 pb-2">
                <input
                  type="text"
                  value={form.hearAboutReferrer}
                  onChange={(e) => set({ hearAboutReferrer: e.target.value })}
                  placeholder="Enter their full name"
                  autoFocus
                  className="w-full rounded-lg px-3 py-2.5 text-[14px] outline-none transition-all duration-200"
                  style={{
                    border: `1.5px solid ${form.hearAboutReferrer.trim().length >= 2 ? "#e8d800" : "#F0E68C"}`,
                    color: "#0D1282",
                    background: "#FFFFFF",
                  }}
                />
              </div>
            </div>
            </motion.div>
          )}
          {form.hearAbout === "Social media" && (
            <motion.div
              key="social-chips"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
            <div
              className="rounded-xl p-3"
              style={{ border: "1.5px solid #E8D800", background: "#FFFDE7" }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] mb-2.5" style={{ color: "#A86E0E" }}>Which platform?</p>
              <div className="flex flex-wrap gap-2">
                {([
                  { name: "Facebook", color: "#1877F2" },
                  { name: "Instagram", color: "#E1306C" },
                  { name: "TikTok", color: "#010101" },
                  { name: "LinkedIn", color: "#0A66C2" },
                ] as const).map(({ name, color }) => {
                  const sel = form.hearAboutSocial === name;
                  return (
                    <motion.button
                      key={name}
                      type="button"
                      onClick={() => set({ hearAboutSocial: name })}
                      whileTap={{ scale: 0.92 }}
                      animate={sel ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all duration-200 flex items-center gap-1.5"
                      style={{
                        background: sel ? color : "#FFFFFF",
                        color: sel ? "#FFFFFF" : "#374151",
                        border: `1.5px solid ${sel ? color : "#E0E6F2"}`,
                        boxShadow: sel ? `0 3px 10px ${color}55` : "0 1px 3px rgba(0,0,0,0.06)",
                      }}
                    >
                      <AnimatePresence>
                        {sel && (
                          <motion.svg key="check"
                            initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 11 }} exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.15 }}
                            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
                            strokeLinecap="round" strokeLinejoin="round" style={{ height: 11, flexShrink: 0 }}
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </motion.svg>
                        )}
                      </AnimatePresence>
                      {name}
                    </motion.button>
                  );
                })}
              </div>
            </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Row 2: Seminar / Event + Direct / Google */}
        <div className="grid grid-cols-2 gap-2">
          {([
            {
              opt: "Seminar / Event" as const,
              icon: (
                <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="5" r="1" /><path d="m9 20 3-6 2 2 2-8" /><path d="m6 10 2-2 4 1 3-3" />
                </svg>
              ),
            },
            {
              opt: "Direct / Google" as const,
              icon: (
                <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              ),
            },
          ] as const).map(({ opt, icon }) => {
            const selected = form.hearAbout === opt;
            return (
              <motion.button
                key={opt}
                type="button"
                onClick={() => set({ hearAbout: opt, hearAboutReferrer: "", hearAboutSocial: "" })}
                whileTap={{ scale: 0.95 }}
                animate={selected ? { scale: [1, 1.03, 1] } : { scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl px-3 py-3.5 text-[13px] font-semibold text-left transition-all duration-200"
                style={{
                  background: selected ? "#FDED22" : "#FFFFFF",
                  color: selected ? "#001353" : "#374151",
                  border: `1.5px solid ${selected ? "#e8d800" : "#E0E6F2"}`,
                  boxShadow: selected ? "0 4px 16px rgba(253,237,34,0.40)" : "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span style={{ color: selected ? "#001353" : "#9CA3AF" }}>{icon}</span>
                  <span className="leading-tight">{opt}</span>
                  <AnimatePresence>
                    {selected && (
                      <motion.svg key="check" className="ml-auto flex-shrink-0"
                        initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }}
                        transition={{ duration: 0.18 }}
                        width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#001353" strokeWidth="3"
                        strokeLinecap="round" strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </motion.svg>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Row 3: Promoter + Branch — a name box slots in under the selected one */}
        <div className="grid grid-cols-2 gap-2">
          {(["Promoter", "Branch"] as const).map((opt) => (
            <HearOptionButton key={opt} opt={opt} icon={HEAR_NEW_ICONS[opt]} selected={form.hearAbout === opt}
              onPick={() => set({ hearAbout: opt, hearAboutReferrer: "", hearAboutSocial: "" })} />
          ))}
        </div>
        <AnimatePresence initial={false}>
          {(form.hearAbout === "Promoter" || form.hearAbout === "Branch") && (
            <HearNamePanel id={`hear-name-${form.hearAbout}`} {...HEAR_NAME_OPTIONS[form.hearAbout]}
              value={form.hearAboutReferrer} onChange={(v) => set({ hearAboutReferrer: v })} />
          )}
        </AnimatePresence>

        {/* Row 4: Employee */}
        <div className="grid grid-cols-2 gap-2">
          <HearOptionButton opt="Employee" icon={HEAR_NEW_ICONS.Employee} selected={form.hearAbout === "Employee"}
            onPick={() => set({ hearAbout: "Employee", hearAboutReferrer: "", hearAboutSocial: "" })} />
        </div>
        <AnimatePresence initial={false}>
          {form.hearAbout === "Employee" && (
            <HearNamePanel id="hear-name-Employee" {...HEAR_NAME_OPTIONS.Employee}
              value={form.hearAboutReferrer} onChange={(v) => set({ hearAboutReferrer: v })} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Success state                                                      */
/* ------------------------------------------------------------------ */

function SuccessCard({ firstName }: { firstName: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-4"
    >
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6"
        style={{ background: "linear-gradient(135deg, #4FBFA8, #2F9D85)" }}
      >
        <motion.svg initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
          className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF"
          strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        >
          <motion.polyline points="20 6 9 17 4 12" />
        </motion.svg>
      </motion.div>
      <h3 className="text-[22px] md:text-[24px] font-bold mb-2"
        style={{ color: "#0D1282", fontFamily: "var(--font-rubik), sans-serif" }}>
        {firstName ? `We've got your details, ${firstName}!` : "We've got your details!"}
      </h3>
      <p className="text-[14px] md:text-[15px] leading-relaxed mb-7" style={{ color: "#5C7189" }}>
        One of our Counselors will reach out soon!
      </p>
      <div className="mt-5">
        <a href="/blogs" className="text-[13px] font-semibold hover:underline" style={{ color: "#4F7DEB" }}>
          While you wait, explore our study-abroad guides →
        </a>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

const CRM_ENDPOINT = "https://edgex.zunkireelabs.com/api/public/submit/admizz/registration-form";
const CRM_API_KEY  = "crm_live_UVtPfdXD6lIZ0S5lSeny9Clv3jKzbGUGM8sgK2Gm3tw";

export default function RegisterForm({ onStepChange, onSubmitSuccess, hideInternalSuccess }: RegisterFormProps = {}) {
  const [step, setStep]               = useState(0);
  const [step2SubStep, setStep2SubStep] = useState(0);
  const [form, setForm]               = useState<FormData>(INITIAL);
  const [submitting, setSubmitting]   = useState(false);
  const [done, setDone]               = useState(false);

  useEffect(() => { onStepChange?.(step); }, [step, onStepChange]);
  useEffect(() => { if (step !== 1) setStep2SubStep(0); }, [step]);

  const set       = (patch: Partial<FormData>) => setForm((f) => ({ ...f, ...patch }));
  const firstName = form.firstName.trim();
  const theme     = STEP_THEME[step];
  const step2Sub0Valid = form.countries.length >= 1 && form.countries.length <= 3;
  const step2Sub1Valid = form.education.trim().length >= 2;
  const stepValid =
    step === 1 && step2SubStep === 0 ? step2Sub0Valid :
    step === 1 && step2SubStep === 1 ? step2Sub1Valid :
    isStepValid(step, form);

  const next = () => {
    if (!stepValid) return;
    if (step === 1 && step2SubStep < 2) { setStep2SubStep((s) => s + 1); return; }
    setStep((s) => Math.min(s + 1, 2));
  };
  const back = () => {
    if (step === 1 && step2SubStep > 0) { setStep2SubStep((s) => s - 1); return; }
    setStep((s) => Math.max(s - 1, 0));
  };

  const buildHearAbout = (payload: FormData): string => {
    if (payload.hearAbout === "Student referral" || isHearNameOption(payload.hearAbout))
      return `${payload.hearAbout}${payload.hearAboutReferrer.trim() ? `: ${payload.hearAboutReferrer.trim()}` : ""}`;
    if (payload.hearAbout === "Social media")
      return `Social media${payload.hearAboutSocial ? `: ${payload.hearAboutSocial}` : ""}`;
    return payload.hearAbout;
  };

  const postToCRM = (payload: FormData, refCode: string | null, affiliateName: string | null, eventId: string) => {
    const { utm_source, utm_medium, utm_campaign } = getUtmAttribution();
    return fetch(CRM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${CRM_API_KEY}`,
      },
      body: JSON.stringify({
        first_name:      payload.firstName.trim(),
        last_name:       payload.lastName.trim() || null,
        email:           payload.email.trim(),
        phone:           `${dialSpec(payload.dialCode).dial} ${payload.phone.trim()}`,
        intake_source:   utm_source || (refCode ? "Affiliate" : "Website"),
        intake_medium:   utm_medium,
        intake_campaign: utm_campaign,
        intake_account:  window.location.pathname,
        custom_fields: {
          city:            payload.city.trim() || null,
          countries:       payload.countries.join(", "),
          intake:          payload.intake,
          field_of_study:  payload.field,
          education_level: payload.education,
          hear_about:      buildHearAbout(payload),
          ...(refCode       ? { ref_code:       refCode       } : {}),
          ...(affiliateName ? { affiliate_name: affiliateName } : {}),
          ...leadTrackingFields(eventId),
        },
      }),
    });
  };

  const submit = async () => {
    if (!stepValid) return;
    setSubmitting(true);
    try {
      const leadId = crypto.randomUUID();
      const eventId = newEventId();
      // URL param takes priority (strongest signal — student is on /register?ref=CODE right now).
      // Also refresh sessionStorage so the current session is properly tagged.
      // readAffiliateRefCookie() checks sessionStorage first, then the 30-day cookie —
      // this prevents stale cookies from falsely attributing organic return visits.
      const urlRef  = new URLSearchParams(window.location.search).get("ref")?.trim() || null;
      if (urlRef) writeAffiliateRef(urlRef);
      const refCode = urlRef ?? readAffiliateRefCookie();
      const source = refCode ? "affiliate-register" : "website-register";

      // Look up affiliate name when a ref code is present
      let affiliateName: string | null = null;
      if (refCode) {
        const { data } = await supabase
          .from("affiliates")
          .select("full_name")
          .eq("referral_code", refCode)
          .in("status", ["active", "approved"])
          .limit(1)
          .maybeSingle();
        affiliateName = data?.full_name ?? null;
      }

      const [supabaseResult, crmResult] = await Promise.allSettled([
        supabase.from("register_leads").insert({
          id:             leadId,
          full_name:      `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
          email:          form.email.trim(),
          phone:          `${dialSpec(form.dialCode).dial} ${form.phone.trim()}`,
          city:           form.city.trim() || null,
          countries:      form.countries.join(", "),
          intake:         form.intake,
          field:          form.field,
          education:      form.education,
          contact_pref:   buildHearAbout(form),
          status:         "new",
          source:         source,
          ref_code:       refCode || null,
          affiliate_name: affiliateName,
        }),
        postToCRM(form, refCode, affiliateName, eventId),
      ]);

      // Log Supabase failures but never block the student — CRM is the primary lead store.
      if (supabaseResult.status === "rejected") {
        console.error("[register] supabase insert failed:", supabaseResult.reason);
      } else if (supabaseResult.value.error) {
        console.error("[register] supabase insert error:", supabaseResult.value.error);
      }

      // Auto-link this registration to the referring affiliate (if any).
      // Fire-and-forget: never blocks the student's success screen.
      if (refCode) {
        createReferralFromRegistration(refCode, {
          full_name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
          countries: form.countries.join(", "),
          lead_id:   leadId,
          email:     form.email.trim(),
        })
          .then(result => {
            if (!result.ok) {
              console.warn("[affiliate referral] not created:", result.error);
            }
          })
          .catch(err => console.warn("[affiliate referral] unexpected:", err));
      }

      // Count the conversion only if the lead was actually stored somewhere.
      const savedToCrm = crmResult.status === "fulfilled" && crmResult.value.ok;
      const savedToSupabase = supabaseResult.status === "fulfilled" && !supabaseResult.value.error;
      if (savedToCrm || savedToSupabase) {
        const spec = dialSpec(form.dialCode);
        trackConversion({
          eventId,
          formName: "register",
          details: {
            destinations: form.countries.join(", "),
            study_level: form.education,
            field: form.field,
            intake: form.intake,
            referred_by_affiliate: refCode ? "yes" : "no",
          },
          user: {
            email: form.email,
            phone: `${spec.dial}${form.phone}`,
            firstName: form.firstName,
            lastName: form.lastName,
            city: form.city,
            countryCode: spec.key,
          },
        });
      }

      setDone(true);
      onSubmitSuccess?.();
    } catch (err) {
      console.error("register-v2 submit error", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (done && !hideInternalSuccess) return <SuccessCard firstName={firstName} />;
  if (done && hideInternalSuccess) return null;

  return (
    <div>

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div key={step}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && <Step1 form={form} set={set} theme={theme} />}
            {step === 1 && <Step2 form={form} set={set} theme={theme} subStep={step2SubStep} firstName={firstName} />}
            {step === 2 && <Step3 form={form} set={set} firstName={firstName} theme={theme} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav — sticky to the bottom of the nearest scroll container (e.g. modal) */}
      <div
        className="sticky bottom-0 bg-white mt-7 pt-4 pb-1 border-t flex items-center justify-between gap-4 z-10"
        style={{ borderColor: "#F0F0F0", boxShadow: "0 -10px 18px -12px rgba(15,23,42,0.10)" }}
      >
        {step > 0 ? (
          <button type="button" onClick={back}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors"
            style={{ color: "#5C7189" }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
        ) : (
          <span />
        )}

        {step < 2 ? (
          <motion.button type="button" onClick={next} disabled={!stepValid}
            whileTap={stepValid ? { scale: 0.96 } : {}}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[13px] font-bold transition-all"
            style={{
              background: stepValid ? `linear-gradient(135deg, ${STEP_THEME[0].accent}, ${STEP_THEME[0].deep})` : "#F0F0F0",
              color: stepValid ? "#FFFFFF" : "#9CA3B5",
              minHeight: 48,
              cursor: stepValid ? "pointer" : "not-allowed",
              boxShadow: stepValid ? `0 6px 20px ${STEP_THEME[0].shadow}` : "none",
            }}
            onMouseEnter={(e) => { if (stepValid) e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Continue
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </motion.button>
        ) : (
          <motion.button type="button" onClick={submit} disabled={!stepValid || submitting}
            whileTap={stepValid && !submitting ? { scale: 0.96 } : {}}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[13px] font-bold transition-all"
            style={{
              background: stepValid && !submitting ? `linear-gradient(135deg, ${STEP_THEME[0].accent}, ${STEP_THEME[0].deep})` : "#F0F0F0",
              color: stepValid && !submitting ? "#FFFFFF" : "#9CA3B5",
              minHeight: 48,
              cursor: stepValid && !submitting ? "pointer" : "not-allowed",
              boxShadow: stepValid && !submitting ? `0 6px 20px ${STEP_THEME[0].shadow}` : "none",
            }}
          >
            {submitting ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                  <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
                  <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
                </svg>
                Submitting…
              </>
            ) : (
              <>
                Submit
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </>
            )}
          </motion.button>
        )}
      </div>
    </div>
  );
}
