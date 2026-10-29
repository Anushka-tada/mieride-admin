// import { getToken, onMessage } from 'firebase/messaging';
// import { useEffect, useRef } from 'react';


// import { env } from '@/config/env';

// import { messaging } from './firebase';
// import { saveFCMTokenServ } from './fcm.api';

// export function useFcmNotifications() {
//   console.log('🔍 [FCM] Hook started');
//   const audioRef = useRef<HTMLAudioElement | null>(null);

//   useEffect(() => {
//     audioRef.current = new Audio('/notification.mp3');
//   }, []);

//   useEffect(() => {
//     console.log('🔍 [FCM] useEffect triggered');
//     if (!messaging) {
//       console.log('❌ [FCM] Messaging is null');
//       return;
//     }

//     const fcmMessaging = messaging;
//     let activeUnsubscribe: (() => void) | null = null;

//     const initFCM = async () => {
//       try {
//         console.log('🔍 [FCM] Requesting permission...');
//         const permission = await Notification.requestPermission();
//         console.log('🔍 [FCM] Permission:', permission);

//         if (permission !== 'granted') return;

//         // 🔥 CHANGED: Scope hata diya aur ready ka wait logic badal diya
//         let swRegistration = await navigator.serviceWorker.getRegistration('/');
        
//         if (!swRegistration) {
//           console.log('🔍 [FCM] Registering new Service Worker...');
//           swRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
//         }

//         // Agar SW abhi active nahi hai, to active hone ka wait karo
//                // Agar SW abhi active nahi hai, to active hone ka wait karo
//         if (!swRegistration.active) {
//           console.log('🔍 [FCM] Waiting for SW to become active...');
//           await new Promise((resolve) => {
//             const worker = swRegistration.installing || swRegistration.waiting;
//             if (worker) {
//               // 👇 Yahan (e: any) ki jagah (e: Event) kar diya hai
//               worker.addEventListener('statechange', (e: Event)     => {
//                 // 👇 e.target ko ServiceWorker me cast kiya taaki state access kar sakein
//                 if ((e.target as ServiceWorker)?.state === 'activated') resolve(true);
//               });
//             } else {
//               resolve(true); // Fallback
//             }
//           });
//         }
//         console.log('✅ [FCM] Service Worker is active!');

//         console.log('🔍 [FCM] Getting Token...');
//         const token = await getToken(fcmMessaging, {
//           vapidKey: env.VITE_FIREBASE_VAPID_KEY,
//           serviceWorkerRegistration: swRegistration,
//         });
//         console.log('✅ [FCM] Token:', token);

//         if (token) {
//           await saveFCMTokenServ(token);
//         }

//         activeUnsubscribe = onMessage(fcmMessaging, (payload) => {
//           console.log('🔔 [FCM] Foreground message:', payload);
//           // ... baaki toast/sound wala code same rahega
//         });
//       } catch (error) {
//         console.error('❌ [FCM] Error:', error);
//       }
//     };

//     initFCM();

//     return () => {
//       if (activeUnsubscribe) activeUnsubscribe();
//     };
//   }, []);
// }





import { getToken, onMessage } from 'firebase/messaging';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

import { env } from '@/config/env';
import { useSessionStore } from '@/auth/session-store';

import { messaging } from './firebase';
import { saveFCMTokenServ } from './fcm.api';

export function useFcmNotifications() {
  const session = useSessionStore((s) => s.session);
  const audioRef = useRef<HTMLAudioElement | null>(null);


  useEffect(() => {
    audioRef.current = new Audio('/notification.mp3');
  }, []);

  useEffect(() => {
    if (!session) return;
    if (!messaging) return;

    const fcmMessaging = messaging;
    let activeUnsubscribe: (() => void) | null = null;

    const initFCM = async () => {
      try {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') return;

        let swRegistration = await navigator.serviceWorker.getRegistration('/');
        
        if (!swRegistration) {
          swRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
        }

        if (!swRegistration.active) {
          await new Promise((resolve) => {
            const worker = swRegistration.installing || swRegistration.waiting;
            if (worker) {
              worker.addEventListener('statechange', (e: Event) => {
                if ((e.target as ServiceWorker)?.state === 'activated') resolve(true);
              });
            } else {
              resolve(true); 
            }
          });
        }

        const token = await getToken(fcmMessaging, {
          vapidKey: env.VITE_FIREBASE_VAPID_KEY,
          serviceWorkerRegistration: swRegistration,
        });

        if (token) {
          await saveFCMTokenServ(token);
        }

        activeUnsubscribe = onMessage(fcmMessaging, (payload) => {
          console.log('🔔 [FCM] Foreground message received:', payload);
          
          const title = payload.notification?.title || 'New Notification';
          const body = payload.notification?.body || '';

          // 1. Sound Play
          if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => {});
          }

          // 2. In-app Toast (Sonner)
          toast(title, { description: body });

          // 3. Native OS Notification (Browser popup)
          if (Notification.permission === 'granted') {
            navigator.serviceWorker.getRegistration('/').then((reg) => {
              if (reg) reg.showNotification(title, { body, icon: '/favicon.webp' });
            });
          }
        });
      } catch (error) {
        console.error('❌ [FCM] Initialization Error:', error);
      }
    };

    initFCM();

    return () => {
      if (activeUnsubscribe) activeUnsubscribe();
    };
  }, [session]);
}