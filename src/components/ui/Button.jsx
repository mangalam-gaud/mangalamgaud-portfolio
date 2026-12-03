import React, { forwardRef } from "react";

/**
 * Mechanical Tactile Actuator Button:
 * - accent: Signal Vermilion (#FF3D00) keycap with 2px solid Ink shadow
 * - outline: Milled Putty (#E3DEC3) tactile button with 1px Ink border
 * - ghost: Minimal clean editorial trigger
 */
export const Button = forwardRef(function Button(
  {
    children,
    className = "",
    variant = "accent",
    asChild = false,
    disabled,
    startIcon,
    ...props
  },
  ref
) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] font-mono text-xs font-bold uppercase tracking-wider transition-all duration-100 disabled:pointer-events-none disabled:opacity-40";

  const variants = {
    accent: "btn-signal px-5 py-2.5",
    outline: "btn-putty px-5 py-2.5",
    ghost:
      "border border-transparent px-4 py-2.5 text-[#474741] hover:text-[#121210] hover:bg-[#ebe8e2]",
  };

  const cls = `${base} ${variants[variant] || variants.accent} ${className}`;

  if (asChild) {
    if (React.isValidElement(children)) {
      const childClass = [cls, children.props?.className].filter(Boolean).join(" ");
      const content = startIcon ? (
        <>
          <span className="shrink-0">{startIcon}</span>
          {children.props?.children}
        </>
      ) : (
        children.props?.children
      );
      return React.cloneElement(
        children,
        {
          ...props,
          ref,
          className: childClass,
          ...(disabled ? { "aria-disabled": true } : {}),
        },
        content
      );
    }
    return (
      <span ref={ref} className={cls} {...props}>
        {startIcon && <span className="shrink-0">{startIcon}</span>}
        {children}
      </span>
    );
  }

  return (
    <button ref={ref} disabled={disabled} className={cls} {...props}>
      {startIcon && <span className="shrink-0">{startIcon}</span>}
      {children}
    </button>
  );
});
