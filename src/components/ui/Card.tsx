import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'bordered' | 'elevated' | 'ghost';
}

export function Card({
  children,
  title,
  description,
  footer,
  className = '',
  padding = 'md',
  variant = 'default',
}: CardProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const variantClasses = {
    default: 'bg-white rounded-lg shadow-sm border border-slate-200',
    bordered: 'bg-white rounded-lg border-2 border-slate-300',
    elevated: 'bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow',
    ghost: 'bg-slate-50 rounded-lg',
  };

  return (
    <div className={`${variantClasses[variant]} ${className}`}>
      {(title || description) && (
        <div className={`${paddingClasses[padding]} ${footer || children ? 'pb-0' : ''}`}>
          {title && (
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-slate-600">{description}</p>
          )}
        </div>
      )}

      {children && (
        <div className={`${paddingClasses[padding]} ${title || description ? 'pt-4' : ''} ${footer ? 'pb-0' : ''}`}>
          {children}
        </div>
      )}

      {footer && (
        <div className={`${paddingClasses[padding]} pt-4 border-t border-slate-200`}>
          {footer}
        </div>
      )}
    </div>
  );
}

// Card Header component for more control
interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export function CardHeader({ children, className = '', action }: CardHeaderProps) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div>{children}</div>
      {action && <div>{action}</div>}
    </div>
  );
}

// Card Title component
interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export function CardTitle({ children, className = '', as: Component = 'h3' }: CardTitleProps) {
  return (
    <Component className={`text-lg font-semibold text-slate-900 ${className}`}>
      {children}
    </Component>
  );
}

// Card Description component
interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function CardDescription({ children, className = '' }: CardDescriptionProps) {
  return (
    <p className={`text-sm text-slate-600 ${className}`}>
      {children}
    </p>
  );
}

// Card Content component
interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
  return <div className={className}>{children}</div>;
}

// Card Footer component
interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
  return <div className={className}>{children}</div>;
}

// Interactive Card variant
interface InteractiveCardProps extends Omit<CardProps, 'variant'> {
  onClick?: () => void;
  href?: string;
  selected?: boolean;
  disabled?: boolean;
}

export function InteractiveCard({
  children,
  title,
  description,
  footer,
  className = '',
  padding = 'md',
  onClick,
  href,
  selected = false,
  disabled = false,
}: InteractiveCardProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const baseClasses =
    'bg-white rounded-lg border-2 transition-all duration-200';

  const interactiveClasses = disabled
    ? 'opacity-50 cursor-not-allowed border-slate-200'
    : selected
    ? 'border-blue-600 ring-2 ring-blue-600 shadow-md'
    : 'border-slate-200 hover:border-blue-400 hover:shadow-md cursor-pointer';

  const content = (
    <>
      {(title || description) && (
        <div className={`${paddingClasses[padding]} ${footer || children ? 'pb-0' : ''}`}>
          {title && (
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-slate-600">{description}</p>
          )}
        </div>
      )}

      {children && (
        <div className={`${paddingClasses[padding]} ${title || description ? 'pt-4' : ''} ${footer ? 'pb-0' : ''}`}>
          {children}
        </div>
      )}

      {footer && (
        <div className={`${paddingClasses[padding]} pt-4 border-t border-slate-200`}>
          {footer}
        </div>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} ${interactiveClasses} ${className} block`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      onClick={disabled ? undefined : onClick}
      className={`${baseClasses} ${interactiveClasses} ${className}`}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      onKeyDown={
        onClick && !disabled
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {content}
    </div>
  );
}

// Card Grid for displaying multiple cards
interface CardGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CardGrid({
  children,
  columns = 3,
  gap = 'md',
  className = '',
}: CardGridProps) {
  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  };

  return (
    <div className={`grid ${columnClasses[columns]} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
}
