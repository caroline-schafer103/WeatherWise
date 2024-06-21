'use client';

export default function AskNotificationPermission() {
  // Check if the browser supports notifications
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications.');
  } else {
    // Ask for permission to show notifications
    Notification.requestPermission((status) => {
      console.log('Notification permission status:', status);
    });
  }
}
