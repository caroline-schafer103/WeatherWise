'use client';

export default function NotifyUser (notificationText = "Thank you for enabling notifications!")  {
    if (Notification.permission === 'granted') {
        navigator.serviceWorker.getRegistration().then(reg => {
          if (reg) {
            const options = {
              body: 'Here is a notification body!',
              vibrate: [100, 50, 100],
              data: {
                dateOfArrival: Date.now(),
                primaryKey: 1
              },
              actions: [
                {action: 'explore', title: 'Go to the site'},
                {action: 'close', title: 'Close the notification'},
              ]
            };
            reg.showNotification('Hello world!', options);
          } else {
            console.log('Service Worker registration not found');
          }
        });
      }
    }

