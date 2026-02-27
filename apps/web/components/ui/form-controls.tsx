"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as SelectPrimitive from "@radix-ui/react-select";
import {
  Search,
  Check,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "./utils";

/* ============================================
   INPUT
   ============================================ */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, leftIcon, id, ...props }, ref) => {
    const inputId = id || React.useId();
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint ? `${inputId}-hint` : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-label-lg">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "w-full rounded-lg border bg-surface-card px-3 py-2.5",
              "text-md text-text-primary placeholder:text-text-tertiary",
              "min-h-[44px]",
              "transition-colors duration-150",
              "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand",
              leftIcon && "pl-10",
              error
                ? "border-error"
                : "border-surface-divider hover:border-text-tertiary",
              className
            )}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              [errorId, hintId].filter(Boolean).join(" ") || undefined
            }
            {...props}
          />
        </div>
        {error && (
          <p id={errorId} className="text-sm text-error" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="text-sm text-text-tertiary">
            {hint}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

/* ============================================
   SEARCH INPUT (pill-shaped, DNA spec)
   ============================================ */

interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  onSearch?: (value: string) => void;
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, onSearch, ...props }, ref) => {
    return (
      <div className="relative">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary"
          strokeWidth={1.75}
        />
        <input
          ref={ref}
          type="search"
          className={cn(
            "w-full rounded-full border border-surface-divider bg-surface-card",
            "pl-11 pr-4 py-2.5 text-base text-text-primary",
            "placeholder:text-text-tertiary",
            "min-h-[44px]",
            "transition-colors duration-150",
            "hover:border-text-tertiary",
            "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand",
            "focus-visible:border-brand",
            className
          )}
          onChange={(e) => onSearch?.(e.target.value)}
          {...props}
        />
      </div>
    );
  }
);
SearchInput.displayName = "SearchInput";

/* ============================================
   TEXTAREA
   ============================================ */

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const textareaId = id || React.useId();
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint ? `${textareaId}-hint` : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className="text-label-lg">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            "w-full rounded-lg border bg-surface-card px-3 py-2.5",
            "text-md text-text-primary placeholder:text-text-tertiary",
            "min-h-[100px] resize-y",
            "transition-colors duration-150",
            "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand",
            error
              ? "border-error"
              : "border-surface-divider hover:border-text-tertiary",
            className
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [errorId, hintId].filter(Boolean).join(" ") || undefined
          }
          {...props}
        />
        {error && (
          <p id={errorId} className="text-sm text-error" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="text-sm text-text-tertiary">
            {hint}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

/* ============================================
   TOGGLE (Radix Switch)
   ============================================ */

interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  label: string;
  description?: string;
}

const Toggle = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Root>,
  ToggleProps
>(({ className, label, description, id, ...props }, ref) => {
  const toggleId = id || React.useId();

  return (
    <div className="flex items-center justify-between gap-3 min-h-[44px]">
      <div className="flex flex-col">
        <label htmlFor={toggleId} className="text-label-lg cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="text-body-md">{description}</p>
        )}
      </div>
      <SwitchPrimitive.Root
        ref={ref}
        id={toggleId}
        className={cn(
          "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center",
          "rounded-full border-2 border-transparent",
          "transition-colors duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "data-[state=checked]:bg-brand data-[state=unchecked]:bg-text-tertiary",
          className
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb
          className={cn(
            "pointer-events-none block h-5 w-5 rounded-full bg-white",
            "transition-transform duration-150",
            "data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
          )}
        />
      </SwitchPrimitive.Root>
    </div>
  );
});
Toggle.displayName = "Toggle";

/* ============================================
   CHECKBOX (Radix)
   ============================================ */

interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label: string;
}

const Checkbox = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, id, ...props }, ref) => {
  const checkboxId = id || React.useId();

  return (
    <div className="flex items-center gap-2 min-h-[44px]">
      <CheckboxPrimitive.Root
        ref={ref}
        id={checkboxId}
        className={cn(
          "peer h-5 w-5 shrink-0 cursor-pointer",
          "rounded-[4px] border border-surface-divider",
          "transition-colors duration-150",
          "hover:border-brand",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "data-[state=checked]:bg-brand data-[state=checked]:border-brand data-[state=checked]:text-white",
          className
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator className="flex items-center justify-center">
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <label htmlFor={checkboxId} className="text-body-lg cursor-pointer">
        {label}
      </label>
    </div>
  );
});
Checkbox.displayName = "Checkbox";

/* ============================================
   SELECT (Radix)
   ============================================ */

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

interface SelectTriggerProps
  extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> {
  label?: string;
}

const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(({ className, children, label, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && <span className="text-label-lg">{label}</span>}
    <SelectPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex items-center justify-between",
        "w-full rounded-lg border border-surface-divider bg-surface-card",
        "px-3 py-2.5 text-md text-text-primary",
        "min-h-[44px] cursor-pointer",
        "transition-colors duration-150",
        "hover:border-text-tertiary",
        "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-[placeholder]:text-text-tertiary",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="h-4 w-4 text-text-secondary" strokeWidth={1.75} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  </div>
));
SelectTrigger.displayName = "SelectTrigger";

const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 overflow-hidden",
        "rounded-lg border border-surface-divider bg-surface-card shadow-dropdown",
        "animate-scale-in",
        "max-h-[300px]",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1",
        className
      )}
      position={position}
      {...props}
    >
      <SelectPrimitive.ScrollUpButton className="flex items-center justify-center h-6 cursor-pointer">
        <ChevronUp className="h-4 w-4" strokeWidth={1.75} />
      </SelectPrimitive.ScrollUpButton>
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectPrimitive.ScrollDownButton className="flex items-center justify-center h-6 cursor-pointer">
        <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
      </SelectPrimitive.ScrollDownButton>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = "SelectContent";

const SelectItem = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex items-center",
      "cursor-pointer select-none",
      "rounded-md px-3 py-2.5 text-base text-text-primary",
      "min-h-[40px]",
      "hover:bg-surface-hover focus:bg-surface-hover",
      "outline-none",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4 text-brand" strokeWidth={1.75} />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText className="pl-6">
      {children}
    </SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = "SelectItem";

export {
  Input,
  SearchInput,
  Textarea,
  Toggle,
  Checkbox,
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
};
