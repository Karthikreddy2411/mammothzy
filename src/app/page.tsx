"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f6f8]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
        {/* Top bar */}
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/mammothzy-logo.png"
              alt="Mammothzy logo"
              width={150}
              height={40}
              priority
            />
          </div>

          <button className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-medium text-gray-700 shadow-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-[11px] text-gray-500">
              P
            </span>
            Profile
          </button>
        </header>

        {/* Main content card */}
        <main className="flex flex-1 flex-col">
          <section className="flex flex-1 overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
            {/* Sidebar */}
            <aside className="w-64 border-r border-gray-100 px-8 py-8">
              <h1 className="text-xl font-semibold text-gray-900">
                Create new Activity
              </h1>

              <nav className="mt-8 space-y-3">
                <StepIndicator
                  index={1}
                  title="Activity Details"
                  subtitle="Tell us about the activity"
                  active
                  completed={false}
                />
                <StepIndicator
                  index={2}
                  title="Location Details"
                  subtitle="Where will this take place?"
                  active={false}
                  completed={false}
                />
              </nav>
            </aside>

            {/* Form area */}
            <section className="flex-1 px-10 py-8">
              <MultiStepActivityForm />
            </section>
          </section>

          {/* Footer */}
          <footer className="mt-8 flex flex-col items-center justify-center gap-2 text-center text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111827] text-white text-sm font-bold">
                M
              </div>
              <span className="font-medium text-gray-800">mammothzy</span>
            </div>
            <p>Marketplace for searching, filtering and instantly booking team activities</p>
            <p className="mt-1 text-[11px] text-gray-400">Copyright © 2024</p>
          </footer>
        </main>
      </div>
    </div>
  );
}

type ActivityFormValues = {
  activityName: string;
  category: string;
  otherCategory: string;
  about: string;
  activityType: string;
  locationType: string;
  minMembers: string;
  maxMembers: string;
};

type LocationFormValues = {
  addressLine1: string;
  addressLine2: string;
  zipCode: string;
  city: string;
  state: string;
  contactNumber: string;
  contactName: string;
};

type FormStep = "activity" | "location";

function MultiStepActivityForm() {
  const [step, setStep] = useState<FormStep>("activity");
  const [activityValues, setActivityValues] = useState<ActivityFormValues>({
    activityName: "",
    category: "",
    otherCategory: "",
    about: "",
    activityType: "",
    locationType: "",
    minMembers: "",
    maxMembers: "",
  });
  const [locationValues, setLocationValues] = useState<LocationFormValues>({
    addressLine1: "",
    addressLine2: "",
    zipCode: "",
    city: "",
    state: "",
    contactNumber: "",
    contactName: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateActivity = (values: ActivityFormValues) => {
    const nextErrors: Record<string, string> = {};
    if (!values.activityName.trim())
      nextErrors.activityName = "Activity name is required.";
    if (!values.category.trim())
      nextErrors.category = "Please select a category.";
    if (values.category === "Other" && !values.otherCategory.trim())
      nextErrors.otherCategory = "Please specify the category.";
    if (!values.about.trim())
      nextErrors.about = "Please describe the activity.";
    if (!values.activityType.trim())
      nextErrors.activityType = "Please select the activity type.";
    if (!values.locationType.trim())
      nextErrors.locationType = "Please select the type of location.";
    if (!values.minMembers.trim())
      nextErrors.minMembers = "Minimum members is required.";
    if (!values.maxMembers.trim())
      nextErrors.maxMembers = "Maximum members is required.";
    return nextErrors;
  };

  const validateLocation = (values: LocationFormValues) => {
    const nextErrors: Record<string, string> = {};
    if (!values.addressLine1.trim())
      nextErrors.addressLine1 = "Address line 1 is required.";
    if (!values.zipCode.trim()) nextErrors.zipCode = "ZIP code is required.";
    if (!values.city.trim()) nextErrors.city = "City is required.";
    if (!values.state.trim()) nextErrors.state = "State is required.";
    if (!values.contactNumber.trim())
      nextErrors.contactNumber = "Contact number is required.";
    return nextErrors;
  };

  const handleNext = () => {
    if (step === "activity") {
      const validationErrors = validateActivity(activityValues);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setErrors({});
      setStep("location");
    }
  };

  const handleBack = () => {
    if (step === "location") {
      setErrors({});
      setStep("activity");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLocation(locationValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      activity: activityValues,
      location: locationValues,
    };

    // Requirement: console log all collected form data
    console.log("New activity created:", payload);

    // Show success modal
    setShowSuccess(true);

    // Reset form to initial values
    setActivityValues({
      activityName: "",
      category: "",
      otherCategory: "",
      about: "",
      activityType: "",
      locationType: "",
      minMembers: "",
      maxMembers: "",
    });
    setLocationValues({
      addressLine1: "",
      addressLine2: "",
      zipCode: "",
      city: "",
      state: "",
      contactNumber: "",
      contactName: "",
    });
    setErrors({});
    setStep("activity");
  };

  const currentTabLabel =
    step === "activity" ? "Activity details" : "Location details";

  return (
    <div className="h-full flex flex-col">
      {/* Tab header row */}
      <div className="flex items-center border-b border-gray-100 mb-6">
        <button
          type="button"
          className={`px-1 pb-3 text-sm font-medium border-b-2 ${
            step === "activity"
              ? "border-[#111827] text-gray-900"
              : "border-transparent text-gray-400"
          }`}
        >
          Activity details
        </button>
        <button
          type="button"
          className={`ml-8 px-1 pb-3 text-sm font-medium border-b-2 ${
            step === "location"
              ? "border-[#111827] text-gray-900"
              : "border-transparent text-gray-400"
          }`}
          onClick={() => {
            // Do not allow jumping to Location tab unless activity step is valid
            const validationErrors = validateActivity(activityValues);
            if (Object.keys(validationErrors).length > 0) {
              setErrors(validationErrors);
              setStep("activity");
              return;
            }
            setErrors({});
            setStep("location");
          }}
        >
          Location details
        </button>
      </div>

      <p className="text-xs text-gray-500 mb-6">
        {currentTabLabel} • All fields marked with{" "}
        <span className="text-red-400">*</span> are mandatory.
      </p>

      <form className="flex-1 space-y-6 overflow-y-auto pr-2" onSubmit={handleSubmit}>
        {step === "activity" ? (
          <>
            <div>
              <h2 className="text-sm font-semibold text-gray-900">
                Activity Details
              </h2>
            </div>

            <TextField
              label="Activity Name"
              required
              placeholder="Eg: Cooking class in Palo Alto"
              value={activityValues.activityName}
              onChange={(value) =>
                setActivityValues((prev) => ({ ...prev, activityName: value }))
              }
              error={errors.activityName}
            />

            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-700">
                Select the best category to describe your activity{" "}
                <span className="text-red-400">*</span>
              </p>
              <div className="space-y-1.5">
                {[
                  "Adventure & Games",
                  "Creative Expression",
                  "Food & Drink",
                  "Learning & Development",
                  "Sports and Fitness",
                  "Volunteering",
                  "Other",
                ].map((option) => (
                  <RadioField
                    key={option}
                    label={option}
                    name="category"
                    checked={activityValues.category === option}
                    onChange={() =>
                      setActivityValues((prev) => ({
                        ...prev,
                        category: option,
                      }))
                    }
                  />
                ))}
              </div>
              {errors.category && (
                <p className="text-[10px] text-red-400 mt-0.5">
                  {errors.category}
                </p>
              )}
              {activityValues.category === "Other" && (
                <div className="mt-2">
                  <TextField
                    label="Specify the category"
                    required
                    placeholder="Eg: Team bonding"
                    value={activityValues.otherCategory}
                    onChange={(value) =>
                      setActivityValues((prev) => ({
                        ...prev,
                        otherCategory: value,
                      }))
                    }
                    error={errors.otherCategory}
                  />
                </div>
              )}
            </div>

            <TextAreaField
              label="About the Activity"
              required
              placeholder="Activity Description"
              value={activityValues.about}
              onChange={(value) =>
                setActivityValues((prev) => ({
                  ...prev,
                  about: value,
                }))
              }
              error={errors.about}
            />

            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-700">
                Please select the activity type{" "}
                <span className="text-red-400">*</span>
              </p>
              <div className="space-y-1.5">
                {["Indoor", "Outdoor", "Virtual"].map((option) => (
                  <RadioField
                    key={option}
                    label={option}
                    name="activityType"
                    checked={activityValues.activityType === option}
                    onChange={() =>
                      setActivityValues((prev) => ({
                        ...prev,
                        activityType: option,
                      }))
                    }
                  />
                ))}
              </div>
              {errors.activityType && (
                <p className="text-[10px] text-red-400 mt-0.5">
                  {errors.activityType}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-700">
                Please select the type of location{" "}
                <span className="text-red-400">*</span>
              </p>
              <div className="space-y-1.5">
                {["Provider Location", "User Location"].map((option) => (
                  <RadioField
                    key={option}
                    label={option}
                    name="locationType"
                    checked={activityValues.locationType === option}
                    onChange={() =>
                      setActivityValues((prev) => ({
                        ...prev,
                        locationType: option,
                      }))
                    }
                  />
                ))}
              </div>
              {errors.locationType && (
                <p className="text-[10px] text-red-400 mt-0.5">
                  {errors.locationType}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-700">
                How many members can take part in the activity?
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Minimum Members"
                  required
                  placeholder="Minimum Members"
                  value={activityValues.minMembers}
                  onChange={(value) =>
                    setActivityValues((prev) => ({
                      ...prev,
                      minMembers: value,
                    }))
                  }
                  error={errors.minMembers}
                />
                <TextField
                  label="Maximum Members"
                  required
                  placeholder="Maximum Members"
                  value={activityValues.maxMembers}
                  onChange={(value) =>
                    setActivityValues((prev) => ({
                      ...prev,
                      maxMembers: value,
                    }))
                  }
                  error={errors.maxMembers}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div>
              <h2 className="text-sm font-semibold text-gray-900">
                Location Details
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Please specify the address for where the activity takes place.
              </p>
            </div>

            <TextField
              label="Address Line 1"
              required
              placeholder="House number and street name"
              value={locationValues.addressLine1}
              onChange={(value) =>
                setLocationValues((prev) => ({
                  ...prev,
                  addressLine1: value,
                }))
              }
              error={errors.addressLine1}
            />
            <TextField
              label="Address Line 2"
              placeholder="Other information, e.g. building name, landmark, etc."
              value={locationValues.addressLine2}
              onChange={(value) =>
                setLocationValues((prev) => ({
                  ...prev,
                  addressLine2: value,
                }))
              }
              error={errors.addressLine2}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <TextField
                label="ZIP Code"
                required
                placeholder="eg: 123 467"
                value={locationValues.zipCode}
                onChange={(value) =>
                  setLocationValues((prev) => ({
                    ...prev,
                    zipCode: value,
                  }))
                }
                error={errors.zipCode}
              />

              <TextField
                label="City"
                required
                placeholder="Eg. Bengaluru"
                value={locationValues.city}
                onChange={(value) =>
                  setLocationValues((prev) => ({ ...prev, city: value }))
                }
                error={errors.city}
              />
              <TextField
                label="State"
                required
                placeholder="Your State"
                value={locationValues.state}
                onChange={(value) =>
                  setLocationValues((prev) => ({ ...prev, state: value }))
                }
                error={errors.state}
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-700">
                Contact details
              </p>
              <p className="text-[11px] text-gray-500">
                Please provide contact information for this activity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <TextField
                label="Contact Number"
                required
                placeholder="Contact Number"
                value={locationValues.contactNumber}
                onChange={(value) =>
                  setLocationValues((prev) => ({
                    ...prev,
                    contactNumber: value,
                  }))
                }
                error={errors.contactNumber}
              />
              <TextField
                label="Contact Name"
                placeholder="Contact Name"
                value={locationValues.contactName}
                onChange={(value) =>
                  setLocationValues((prev) => ({
                    ...prev,
                    contactName: value,
                  }))
                }
                error={errors.contactName}
              />
            </div>
          </>
        )}

        {/* Actions */}
        <div className="pt-4 flex justify-between items-center border-t border-gray-100 mt-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === "activity"}
            className={`text-xs font-medium px-4 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors ${
              step === "activity"
                ? "opacity-40 cursor-not-allowed bg-gray-50"
                : ""
            }`}
          >
            Back
          </button>

          {step === "activity" ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition-colors"
            >
              Save and Continue
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-8 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition-colors"
            >
              Submit
            </button>
          )}
        </div>
      </form>

      {showSuccess && (
        <SuccessModal
          onClose={() => {
            setShowSuccess(false);
          }}
        />
      )}
    </div>
  );
}

type FieldProps = {
  label: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
};

function TextField({
  label,
  required,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-700">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        className={`h-10 rounded-full border bg-white px-4 text-xs text-gray-900 placeholder:text-gray-400 outline-none transition-colors ${
          error ? "border-red-400" : "border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
        }`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-[10px] text-red-400 mt-0.5">{error}</p>}
    </div>
  );
}

type SelectFieldProps = {
  label: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  options: string[];
};

function SelectField({
  label,
  required,
  placeholder,
  value,
  onChange,
  error,
  options,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-700">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <select
        className={`h-10 rounded-full border bg-white px-4 text-xs text-gray-900 outline-none transition-colors ${
          error ? "border-red-400" : "border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{placeholder ?? "Select an option"}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="text-[10px] text-red-400 mt-0.5">{error}</p>}
    </div>
  );
}

type TextAreaFieldProps = {
  label: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

function TextAreaField({
  label,
  required,
  placeholder,
  value,
  onChange,
  error,
}: TextAreaFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-700">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <textarea
        className={`min-h-[120px] rounded-2xl border bg-white px-4 py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none transition-colors resize-none ${
          error ? "border-red-400" : "border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
        }`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-[10px] text-red-400 mt-0.5">{error}</p>}
    </div>
  );
}

type RadioFieldProps = {
  label: string;
  name: string;
  checked: boolean;
  onChange: () => void;
};

function RadioField({ label, name, checked, onChange }: RadioFieldProps) {
  return (
    <label className="flex items-center gap-2 text-xs text-gray-700">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-3.5 w-3.5 rounded-full border-gray-300 text-[#111827] focus:ring-0"
      />
      <span>{label}</span>
    </label>
  );
}

type StepIndicatorProps = {
  index: number;
  title: string;
  subtitle: string;
  active?: boolean;
  completed?: boolean;
};

function StepIndicator({
  index,
  title,
  subtitle,
  active,
  completed,
}: StepIndicatorProps) {
  const circleClasses = completed
    ? "bg-[#111827] text-white"
    : active
    ? "bg-[#111827] text-white"
    : "bg-white border border-gray-200 text-gray-400";

  return (
    <div className="flex gap-3">
      <div
        className={`h-7 w-7 flex items-center justify-center rounded-full text-xs font-semibold ${circleClasses}`}
      >
        {index}
      </div>
      <div className="flex-1">
        <p className="text-xs font-medium text-gray-900">{title}</p>
        <p className="mt-1 text-[11px] text-gray-400 leading-snug">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

type SuccessModalProps = {
  onClose: () => void;
};

function SuccessModal({ onClose }: SuccessModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="relative w-full max-w-xs rounded-2xl bg-white px-6 py-6 shadow-[0_18px_50px_rgba(15,23,42,0.3)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 text-xs text-gray-400 hover:text-gray-600"
          aria-label="Close"
        >
          ×
        </button>
        <div className="flex flex-col items-center gap-3 pt-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e0f2fe]">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22c55e] text-white text-lg">
              ✓
            </div>
          </div>
          <p className="mt-1 text-sm font-medium text-gray-900">
            Form Submitted
          </p>
        </div>
      </div>
    </div>
  );
}
