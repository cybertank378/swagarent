// Files: src/shared/component/Button.tsx
"use client";

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import type {
  IconType,
} from "react-icons";

import clsx from "clsx";

type Variant =
    | "filled"
    | "label"
    | "outline"
    | "text"
    | "ghost";

type Size =
    | "lg"
    | "md"
    | "sm";

type Shape =
    | "rounded"
    | "circle";

type Color =
    | "primary"
    | "secondary"
    | "error"
    | "warning"
    | "info"
    | "success";

interface Props
    extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;

  variant?: Variant;

  size?: Size;

  color?: Color;

  leftIcon?: IconType;

  rightIcon?: IconType;

  loading?: boolean;

  iconOnly?: boolean;

  shape?: Shape;

  fullWidth?: boolean;
}

const baseStyles =
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const sizeStyles: Record<
    Size,
    string
> = {
  lg: "h-12 px-6 text-base",

  md: "h-10 px-4 text-sm",

  sm: "h-9 px-3 text-sm",
};

const iconOnlySizeStyles: Record<
    Size,
    string
> = {
  lg: "h-12 w-12",

  md: "h-10 w-10",

  sm: "h-9 w-9",
};

const iconSizeMap: Record<
    Size,
    number
> = {
  lg: 18,

  md: 16,

  sm: 14,
};

const shapeStyles: Record<
    Shape,
    string
> = {
  rounded: "rounded-lg",

  circle: "rounded-full",
};

const colorMap: Record<
    Color,
    Record<Variant, string>
> = {
  primary: {
    filled:
        "bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 focus:ring-indigo-400",

    label:
        "bg-indigo-100 text-indigo-600 hover:bg-indigo-200",

    outline:
        "border border-indigo-500 text-indigo-600 hover:bg-indigo-50",

    text:
        "text-indigo-600 hover:bg-indigo-50",

    ghost:
        "text-indigo-600 hover:bg-indigo-50",
  },

  secondary: {
    filled:
        "bg-gray-600 text-white hover:bg-gray-700 active:bg-gray-800 focus:ring-gray-400",

    label:
        "bg-gray-100 text-gray-700 hover:bg-gray-200",

    outline:
        "border border-gray-400 text-gray-700 hover:bg-gray-50",

    text:
        "text-gray-700 hover:bg-gray-50",

    ghost:
        "text-gray-700 hover:bg-gray-50",
  },

  error: {
    filled:
        "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus:ring-red-400",

    label:
        "bg-red-100 text-red-600 hover:bg-red-200",

    outline:
        "border border-red-500 text-red-600 hover:bg-red-50",

    text:
        "text-red-600 hover:bg-red-50",

    ghost:
        "text-red-600 hover:bg-red-50",
  },

  warning: {
    filled:
        "bg-yellow-500 text-white hover:bg-yellow-600 active:bg-yellow-700 focus:ring-yellow-400",

    label:
        "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",

    outline:
        "border border-yellow-500 text-yellow-700 hover:bg-yellow-50",

    text:
        "text-yellow-700 hover:bg-yellow-50",

    ghost:
        "text-yellow-700 hover:bg-yellow-50",
  },

  info: {
    filled:
        "bg-cyan-600 text-white hover:bg-cyan-700 active:bg-cyan-800 focus:ring-cyan-400",

    label:
        "bg-cyan-100 text-cyan-700 hover:bg-cyan-200",

    outline:
        "border border-cyan-500 text-cyan-700 hover:bg-cyan-50",

    text:
        "text-cyan-700 hover:bg-cyan-50",

    ghost:
        "text-cyan-700 hover:bg-cyan-50",
  },

  success: {
    filled:
        "bg-green-600 text-white hover:bg-green-700 active:bg-green-800 focus:ring-green-400",

    label:
        "bg-green-100 text-green-700 hover:bg-green-200",

    outline:
        "border border-green-500 text-green-700 hover:bg-green-50",

    text:
        "text-green-700 hover:bg-green-50",

    ghost:
        "text-green-700 hover:bg-green-50",
  },
};

export default function Button({
                                 children,
                                 variant = "filled",
                                 size = "md",
                                 color = "primary",
                                 leftIcon: LeftIcon,
                                 rightIcon: RightIcon,
                                 loading = false,
                                 iconOnly = false,
                                 shape = "rounded",
                                 fullWidth = false,
                                 className,
                                 disabled,
                                 type = "button",
                                 ...props
                               }: Props) {
  const isIconOnly =
      iconOnly ||
      (!children &&
          (LeftIcon || RightIcon));

  const iconSize =
      iconSizeMap[size];

  return (
      <button
          type={type}
          disabled={
              disabled || loading
          }
          className={clsx(
              baseStyles,
              shapeStyles[shape],
              isIconOnly
                  ? iconOnlySizeStyles[
                      size
                      ]
                  : sizeStyles[size],
              colorMap[color][
                  variant
                  ],
              fullWidth && "w-full",
              className,
          )}
          {...props}
      >
        {loading ? (
            <svg
                className="animate-spin"
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill="none"
            >
              <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
              />

              <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
        ) : (
            <>
              {LeftIcon && (
                  <LeftIcon
                      size={
                        iconSize
                      }
                      className="shrink-0"
                  />
              )}

              {!isIconOnly && (
                  <span>
                            {
                              children
                            }
                        </span>
              )}

              {RightIcon && (
                  <RightIcon
                      size={
                        iconSize
                      }
                      className="shrink-0"
                  />
              )}
            </>
        )}
      </button>
  );
}