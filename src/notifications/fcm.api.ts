import { http } from '@/apis/client/http';

export const saveFCMTokenServ = async (token: string) => {
  try {
    // Aapke http client me token auto-attach hota hai
    await http.patch(
      '/admin/profile/web-push-token',
      {
        fcm_id: token,
        device_type: 'web',
      },
      { skipSuccessToast: true } 
    );
    console.log('✅ FCM Token saved to DB');
  } catch (error) {
    console.error('❌ Failed to save FCM Token:', error);
  }
};