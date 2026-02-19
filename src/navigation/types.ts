import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SCREEN_NAMES } from '../constants/screenNames';

// Define the parameter list for all screens in your navigation stack
export type RootStackParamList = {
  [SCREEN_NAMES.SPLASH]: undefined;
  [SCREEN_NAMES.ONBOARDING]: undefined;
  [SCREEN_NAMES.UPLOAD_YOUR_VIDEO]: undefined;
  [SCREEN_NAMES.OTP]: { email: string };
  [SCREEN_NAMES.PRIVACY_POLICY]: undefined;
  [SCREEN_NAMES.RECORD_VIDEO]: undefined;
  [SCREEN_NAMES.PREVIEW_VIDEO]: { videoPath?: string };
  [SCREEN_NAMES.UPLOAD_VIDEO_FROM_DEVICE]: undefined;
  [SCREEN_NAMES.SUCCESS]: undefined;
  [SCREEN_NAMES.UPLOAD_YOUR_AUDIO]: undefined;
  [SCREEN_NAMES.RECORD_AUDIO] : undefined;
  [SCREEN_NAMES.PREVIEW_AUDIO] : { audioPath?: string} ;
  [SCREEN_NAMES.UPLOAD_AUDIO_FROM_DEVICE] : undefined;
  [SCREEN_NAMES.THANK_YOU] : undefined;
};

// Navigation prop types for each screen
export type OnboardingScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.ONBOARDING
>;

export type UploadYourVideoScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.UPLOAD_YOUR_VIDEO
>;

export type SplashScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.SPLASH
>;

export type OTPScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.OTP
>;

export type PrivacyPolicyScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.PRIVACY_POLICY
>;

export type RecordVideoScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.RECORD_VIDEO
>;

export type PreviewVideoScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.PREVIEW_VIDEO
>;

export type UploadVideoFromDeviceScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.UPLOAD_VIDEO_FROM_DEVICE
>;


export type SuccessScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.SUCCESS
>;

export type UploadYourAudioScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.UPLOAD_YOUR_AUDIO
>;

export type RecordAudioScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.RECORD_AUDIO
>;

export type PreviewAudioScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.PREVIEW_AUDIO
>;

export type UploadAudioFromDeviceScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.UPLOAD_AUDIO_FROM_DEVICE
>;

export type ThankYouScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof SCREEN_NAMES.THANK_YOU
>;