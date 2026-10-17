import React from 'react';
import { ArrowRight } from 'lucide-react';

type Variant = 'primary' | 'outline';

interface BaseProps {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}
type AsLink = BaseProps & { href: string; external?: boolean; onClick?: never; type?: never };
type AsButton = BaseProps & { onClick?: () => void; type?: 'button' | 'submit'; href?: never; external?: never };
type Props = AsLink | AsButton;

const base =
  'inline-flex h-11 items-center justify-center gap-2.5 rounded-full px-7 text-[12px] tracking-[0.01em] transition-all duration-200 cursor-pointer whitespace-nowrap';

const styles: Record<Variant, string> = {
  primary: 'btn-gradient font-semibold',
  outline: 'btn-outline font-medium',
};

export const Button: React.FC<Props> = ({
  variant = 'primary',
  arrow = true,
  className = '',
  children,
  ...rest
}) => {
  const cls = `${base} ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} />}
    </>
  );

  if ('href' in rest && rest.href) {
    return (
      <a
        href={rest.href}
        className={cls}
        {...(rest.external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }
  const { onClick, type = 'button' } = rest as AsButton;
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
};
