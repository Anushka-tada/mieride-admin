//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\app\app.tsx

import { RouterProvider } from 'react-router/dom';

import { TwilioVoiceMount, useCallStore } from '@/call';
import { TwilioUserVoiceMount } from '@/call/twilio-user-voice';


import { AppProvider } from './provider';
import { router } from './router';

function GeneralCallMount() {
  const isViewCall = useCallStore((s) => !!s.activeCall?.view);
  return isViewCall ? null : <TwilioVoiceMount />;
}


export function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
       <GeneralCallMount />
      <TwilioUserVoiceMount />
    </AppProvider>
  );
}
