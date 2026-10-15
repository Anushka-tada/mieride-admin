//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\app\app.tsx

import { RouterProvider } from 'react-router/dom';
import { TwilioVoiceMount } from '@/call';

import { AppProvider } from './provider';
import { router } from './router';

export function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
       <TwilioVoiceMount />
    </AppProvider>
  );
}
