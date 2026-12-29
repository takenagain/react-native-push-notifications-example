import {module as push} from '@aws-amplify/rtn-push-notification';
import {Platform} from 'react-native';

const logNotification = notification => console.log('notification: ', notification);

export function listenForPushNotifications() {
  const {NativeEvent, NativeHeadlessTaskKey} = push.getConstants();

  push.addTokenEventListener(NativeEvent.TOKEN_RECEIVED, token => {
    console.log('token: ', token);
  });
  push.addMessageEventListener(NativeEvent.FOREGROUND_MESSAGE_RECEIVED, logNotification);
  push.addMessageEventListener(NativeEvent.NOTIFICATION_OPENED, logNotification);
  push.addMessageEventListener(NativeEvent.LAUNCH_NOTIFICATION_OPENED, logNotification);

  if (NativeHeadlessTaskKey) {
    push.registerHeadlessTask(async notification => logNotification(notification));
  } else {
    push.addMessageEventListener(NativeEvent.BACKGROUND_MESSAGE_RECEIVED, (notification, completionId) => {
      try {
        logNotification(notification);
      } finally {
        if (completionId) {
          push.completeNotification(completionId);
        }
      }
    });
  }
}

export async function requestPushPermission() {
  const status = await push.getPermissionStatus();
  if (status === 'shouldRequest' || (Platform.OS === 'ios' && status === 'shouldExplainThenRequest')) {
    await push.requestPermissions();
  }
}
