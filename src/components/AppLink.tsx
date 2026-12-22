import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import type { AppRoute } from '../data/catalogue';
import { routeToPath } from '../utils/seo';

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onAfterClick?: () => void;
  children: ReactNode;
}

export function AppLink({
  route,
  onNavigate,
  onAfterClick,
  children,
  ...rest
}: AppLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    onAfterClick?.();
    onNavigate(route);
  };

  return (
    <a href={routeToPath(route)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
