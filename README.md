# React Native push notification example

The app prints the device push token and received notifications. Android uses the existing Firebase project and `com.sjoe` client in `android/app/google-services.json`. iOS uses CocoaPods for the Amplify native module and requires an APNs-enabled signing profile for the existing bundle identifier.

Use the Node versions in `package.json` and Yarn 4.19.0. The iOS project uses the `sjoe` scheme in the CocoaPods-generated workspace.

For direct delivery, send to a current FCM or APNs token through the existing AWS End User Messaging Push app and channel. AWS retired Pinpoint endpoint registration on October 30, 2026. A replacement device registry requires owner-side provisioning. [AWS migration guide](https://docs.aws.amazon.com/pinpoint/latest/userguide/migrate.html)
