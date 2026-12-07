import React from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'accent' | 'outline-light';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsLink = BaseProps & {
  to: string;
  href?: never;
  onClick?: never;
  type?: never;
};

type ButtonAsAnchor = BaseProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = BaseProps & {
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  to?: never;
  href?: never;
};

type ButtonLinkProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton;

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-[#0B192C] text-white border border-[#0B192C] hover:bg-[#10243E] hover:border-[#10243E] shadow-xs',
  secondary:
    'bg-white text-[#0B192C] border border-slate-300 hover:border-[#0B192C] hover:bg-slate-50',
  accent:
    'bg-[#C8102E] text-white border border-[#C8102E] hover:bg-[#A60D26] hover:border-[#A60D26] shadow-xs',
  'outline-light':
    'bg-transparent text-white border border-slate-400/60 hover:bg-white/10 hover:border-white',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm sm:text-base',
};

export const ButtonLink: React.FC<ButtonLinkProps> = (props) => {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-tight transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={`${classes} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
};
