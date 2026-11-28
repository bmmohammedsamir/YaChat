import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuthContext } from '~/hooks';

export default function useAuthRedirect() {
  const { user, roles, isAuthenticated } = useAuthContext();
  const location = useLocation();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isAuthenticated) {
        return;
      }

      if (location.pathname === '/guest' || location.pathname.startsWith('/login')) {
        return;
      }

      const target = `${location.pathname}${location.search}${location.hash}`;
      const nextUrl =
        target && target !== '/'
          ? `/guest?redirectTo=${encodeURIComponent(target)}`
          : '/guest';
      window.location.replace(nextUrl);
    }, 300);

    return () => {
      clearTimeout(timeout);
    };
  }, [isAuthenticated, location]);

  return {
    user,
    roles,
    isAuthenticated,
  };
}
