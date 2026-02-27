"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import { ptBR } from "date-fns/locale";
import { format } from "date-fns";
import { cva, type VariantProps } from "class-variance-authority";
import { Calendar as CalendarIcon, X } from "lucide-react";
import { cn } from "./utils";

/* ============================================
   BADGE
   ============================================ */

const badgeVariants = cva(
  [
    "inline-flex items-center gap-1 font-medium",
    "rounded-full whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        default: "bg-surface-divider text-text-secondary",
        brand: "bg-brand-subtle text-brand",
        success: "bg-success-subtle text-success-text",
        error: "bg-error-subtle text-error-text",
        warning: "bg-warning-subtle text-warning-text",
        info: "bg-brand-subtle text-brand",
        voto: "bg-voto-subtle text-voto",
        gasto: "bg-gasto-subtle text-gasto",
        projeto: "bg-projeto-subtle text-projeto",
        noticia: "bg-noticia-subtle text-noticia",
        outline: "border border-surface-divider text-text-secondary bg-transparent",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

function Badge({
  className,
  variant,
  size,
  dot,
  children,
  ...props
}: BadgeProps): React.ReactElement {
  return (
    <span className={cn(badgeVariants({ variant, size, className }))} {...props}>
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "success" && "bg-success",
            variant === "error" && "bg-error",
            variant === "warning" && "bg-warning",
            variant === "brand" && "bg-brand",
            !variant || variant === "default" ? "bg-text-tertiary" : ""
          )}
        />
      )}
      {children}
    </span>
  );
}

/* ============================================
   AVATAR
   ============================================ */

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  fallback?: string;
}

function Avatar({
  src,
  alt,
  size = "md",
  fallback,
  className,
  ...props
}: AvatarProps): React.ReactElement {
  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-lg",
  };

  const initials = fallback || alt.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div
      className={cn(
        "relative shrink-0 rounded-full overflow-hidden",
        "bg-surface-divider",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-brand-subtle text-brand font-semibold">
          {initials}
        </div>
      )}
    </div>
  );
}

/* ============================================
   CARD (no shadow — flat design DNA)
   ============================================ */

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  noBorder?: boolean;
}

function Card({
  className,
  noBorder,
  ...props
}: CardProps): React.ReactElement {
  return (
    <div
      className={cn(
        "rounded-lg bg-surface-card",
        !noBorder && "border border-surface-divider",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return <div className={cn("px-4 pt-4 pb-2", className)} {...props} />;
}

function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return <div className={cn("px-4 py-3", className)} {...props} />;
}

function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div
      className={cn(
        "flex items-center px-4 py-3 border-t border-surface-divider",
        className
      )}
      {...props}
    />
  );
}

/* ============================================
   TABS (underline style, Twitter DNA)
   ============================================ */

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "flex border-b border-surface-divider",
      className
    )}
    {...props}
  />
));
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex-1 px-4 py-3 cursor-pointer",
      "text-base font-medium text-text-secondary",
      "min-h-[44px]",
      "border-b-2 border-transparent",
      "transition-colors duration-150",
      "hover:bg-surface-hover",
      "data-[state=active]:text-text-primary data-[state=active]:font-bold",
      "data-[state=active]:border-brand",
      "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand",
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn("focus-visible:outline-none", className)}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";

/* ============================================
   TOOLTIP
   ============================================ */

const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 rounded-md bg-gray-900 px-3 py-1.5",
        "text-xs text-white",
        "animate-fade-in",
        className
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = "TooltipContent";

/* ============================================
   SKELETON
   ============================================ */

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-md bg-surface-divider",
        "bg-[length:400%_100%]",
        "bg-gradient-to-r from-surface-divider via-surface-hover to-surface-divider",
        "animate-skeleton",
        className
      )}
      {...props}
    />
  );
}

/* ============================================
   TOAST
   ============================================ */

interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "success" | "error" | "info" | "warning";
  onClose?: () => void;
}

function Toast({
  variant = "info",
  onClose,
  children,
  className,
  ...props
}: ToastProps): React.ReactElement {
  const variantClasses = {
    success: "bg-success-subtle text-success-text border-success",
    error: "bg-error-subtle text-error-text border-error",
    info: "bg-brand-subtle text-brand border-brand",
    warning: "bg-warning-subtle text-warning-text border-warning",
  };

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "flex items-center gap-3 px-4 py-3",
        "rounded-lg border",
        "animate-slide-up",
        "text-base",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      <span className="flex-1">{children}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="cursor-pointer shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:opacity-70 transition-opacity"
          aria-label="Fechar notificação"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
}

/* ============================================
   DROPDOWN MENU (shadow — exception per DNA)
   ============================================ */

const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-[180px] overflow-hidden",
        "rounded-lg border border-surface-divider bg-surface-card shadow-dropdown",
        "p-1 animate-scale-in",
        className
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = "DropdownMenuContent";

interface DropdownMenuItemProps
  extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> {
  destructive?: boolean;
}

const DropdownMenuItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuItemProps
>(({ className, destructive, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex items-center gap-2",
      "cursor-pointer select-none",
      "rounded-md px-3 py-2.5 text-base outline-none",
      "min-h-[40px]",
      "transition-colors duration-100",
      destructive
        ? "text-error hover:bg-error-subtle focus:bg-error-subtle"
        : "text-text-primary hover:bg-surface-hover focus:bg-surface-hover",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

const DropdownMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-surface-divider", className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

/* ============================================
   CALENDAR (react-day-picker, pt-BR)
   ============================================ */

type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  ...props
}: CalendarProps): React.ReactElement {
  return (
    <DayPicker
      locale={ptBR}
      className={cn("p-3", className)}
      classNames={{
        month_caption: "text-label-lg mb-2",
        weekdays: "flex",
        weekday: "text-caption w-9 text-center",
        week: "flex mt-1",
        day: "text-center text-base",
        day_button: cn(
          "h-9 w-9 rounded-full cursor-pointer",
          "hover:bg-surface-hover",
          "focus-visible:outline-2 focus-visible:outline-brand"
        ),
        selected: "bg-brand text-white hover:bg-brand-hover",
        today: "font-bold text-brand",
        disabled: "text-text-tertiary opacity-50",
        outside: "text-text-tertiary opacity-50",
        ...classNames,
      }}
      {...props}
    />
  );
}

/* ============================================
   DATE PICKER (Calendar + Popover)
   ============================================ */

interface DatePickerProps {
  label?: string;
  placeholder?: string;
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
}

function DatePicker({
  label,
  placeholder = "Selecione uma data",
  date,
  onDateChange,
}: DatePickerProps): React.ReactElement {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <span className="text-label-lg">{label}</span>}
      <PopoverPrimitive.Root>
        <PopoverPrimitive.Trigger
          className={cn(
            "flex items-center gap-2",
            "w-full rounded-lg border border-surface-divider bg-surface-card",
            "px-3 py-2.5 text-md min-h-[44px]",
            "cursor-pointer",
            "transition-colors duration-150",
            "hover:border-text-tertiary",
            "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand",
            date ? "text-text-primary" : "text-text-tertiary"
          )}
        >
          <CalendarIcon className="h-4 w-4 text-text-secondary" strokeWidth={1.75} />
          {date ? format(date, "dd/MM/yyyy") : placeholder}
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            className={cn(
              "z-50 rounded-lg border border-surface-divider bg-surface-card shadow-dropdown",
              "animate-scale-in"
            )}
            sideOffset={4}
            align="start"
          >
            <Calendar
              mode="single"
              selected={date}
              onSelect={onDateChange}
            />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    </div>
  );
}

/* ============================================
   EXPORTS
   ============================================ */

export {
  Badge,
  badgeVariants,
  Avatar,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Skeleton,
  Toast,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  Calendar,
  DatePicker,
};
