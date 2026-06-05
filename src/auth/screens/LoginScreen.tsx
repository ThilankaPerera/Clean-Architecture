import React from 'react';

import { LoginForm } from '@/auth/components/LoginForm';
import { Screen } from '@/components/ui/Screen';

export function LoginScreen() {
  return (
    <Screen scroll>
      <LoginForm />
    </Screen>
  );
}
