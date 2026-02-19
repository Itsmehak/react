import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStaticNavigation } from '@react-navigation/native';
import { SCREEN_NAMES } from '../constants/screenNames';
import SplashScreen from '../screens/Splash';
import OnboardingScreen from '../screens/Onboarding';
import UploadYourVideoScreen from '../screens/UploadYourVideo';
import OTPScreen from '../screens/Otp';
import PrivacyPolicyScreen from '../screens/PrivacyPolicy';
import RecordVideoScreen from '../screens/RecordVideo';
import PreviewVideoScreen from '../screens/PreviewVideo';
import UploadVideoFromDeviceScreen from '../screens/UploadVideoFromDevice';
import SuccessScreen from '../screens/Success';
import UploadYourAudioScreen from '../screens/UploadYourAudio';
import RecordAudioScreen from '../screens/RecordAudio';
import PreviewAudioScreen from '../screens/PreviewAudio';
import UploadAudioFromDeviceScreen from '../screens/UploadAudioFromDevice';
import ThankYouScreen from '../screens/ThankYou';
import { Scan } from 'iconsax-react-nativejs';

export const RootStack = createNativeStackNavigator({
  initialRouteName: SCREEN_NAMES.SPLASH,
  screenOptions: {
    headerShown: false,
  },
  screens: {
    [SCREEN_NAMES.SPLASH]: SplashScreen,
    [SCREEN_NAMES.ONBOARDING]: OnboardingScreen,
    [SCREEN_NAMES.UPLOAD_YOUR_VIDEO]: UploadYourVideoScreen,
    [SCREEN_NAMES.OTP]: OTPScreen,
    [SCREEN_NAMES.PRIVACY_POLICY]: PrivacyPolicyScreen,
    [SCREEN_NAMES.RECORD_VIDEO]: RecordVideoScreen,
    [SCREEN_NAMES.PREVIEW_VIDEO]: PreviewVideoScreen,
    [SCREEN_NAMES.UPLOAD_VIDEO_FROM_DEVICE]: UploadVideoFromDeviceScreen,
    [SCREEN_NAMES.SUCCESS]: SuccessScreen,
    [SCREEN_NAMES.UPLOAD_YOUR_AUDIO] : UploadYourAudioScreen ,
    [SCREEN_NAMES.RECORD_AUDIO] : RecordAudioScreen,
    [SCREEN_NAMES.PREVIEW_AUDIO] : PreviewAudioScreen,
    [SCREEN_NAMES.UPLOAD_AUDIO_FROM_DEVICE] : UploadAudioFromDeviceScreen,
    [SCREEN_NAMES.THANK_YOU] : ThankYouScreen,
  },
});

export const Navigation = createStaticNavigation(RootStack);