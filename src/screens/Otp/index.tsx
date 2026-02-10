import { useState, useMemo, useRef } from 'react';
import { View, StyleSheet, Text, Image, TextInput } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ArrowLeft } from 'iconsax-react-nativejs';

import {
  Container,
  AppHeader,
  AppFooter,
  AppCard,
  AppTitle,
  AppDescription,
} from '../../components/common';
import { Button } from '../../components/buttons';

import { fp, hp, wp } from '../../utils';
import { palette } from '../../theme/colors';
import { IMAGES } from '../../constants';
import { SCREEN_NAMES } from '../../constants/screenNames';
import {
  OTPScreenNavigationProp,
  RootStackParamList,
} from '../../navigation/types';

const OTP_LENGTH = 4;

const OTPScreen = () => {
  const navigation = useNavigation<OTPScreenNavigationProp>();
  const route =
    useRoute<
      RouteProp<RootStackParamList, typeof SCREEN_NAMES.OTP>
    >();

  const { email: userEmail } = route.params;

  /* ================= STATE ================= */

  const [otp, setOtp] = useState<string[]>(
    Array(OTP_LENGTH).fill('')
  );

  const inputsRef = useRef<Array<TextInput | null>>([]);

  /* ================= VALIDATION ================= */

  const otpValue = useMemo(() => otp.join(''), [otp]);

  const isValid = useMemo(
    () => otpValue.length === OTP_LENGTH,
    [otpValue]
  );

  /* ================= HANDLERS ================= */

  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (!isValid) return;
    navigation.navigate(SCREEN_NAMES.ONBOARDING);
  };

  /* ================= RENDER ================= */

  return (
    <Container
      topSafeArea={true}
      useGradient
      renderHeader={<AppHeader showBack={false} />}
      isScrollable
      renderBottom={
        <View style={styles.bottomActions}>
          <Button
            title="Back"
            onPress={() => navigation.goBack()}
            iconPosition="left"
            icon={<ArrowLeft size={24} color={palette.primary} />}
            variant="secondary"
            titleColor={palette.primary}
          />
          <Button title="Verify" disabled={!isValid} onPress={handleVerify} />
        </View>
      }
    >
      <View style={styles.mainContainer}>
        <AppCard>
          <View style={{ alignItems: 'center' }}>
            <View style={styles.heroContainer}>
              <Image
                source={IMAGES.BG}
                style={styles.heroImage}
                resizeMode="contain"
              />
            </View>

            <AppTitle title="Enter OTP" mB={hp(4)} />
            <AppDescription
              text={`We’ve sent an OTP code to your email,\n${userEmail}`}
              mB={hp(22)}
            />

            {/* OTP INPUT BOXES */}
            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref: any) => (inputsRef.current[index] = ref)}
                  value={digit}
                  onChangeText={(value) => handleOtpChange(value, index)}
                  onKeyPress={({ nativeEvent }) =>
                    handleKeyPress(nativeEvent.key, index)
                  }
                  keyboardType="number-pad"
                  maxLength={1}
                  style={[styles.otpBox, digit && styles.otpBoxFilled]}
                  textAlign="center"
                  autoFocus={index === 0}
                />
              ))}
            </View>

            <AppDescription
              text="Didn’t receive OTP? Resend"
              mB={0}
              mT={hp(24)}
              fontSize={fp(14)}
            />

            <View style={{ marginTop: hp(40) }}>
              <AppFooter />
            </View>
          </View>
        </AppCard>
      </View>
    </Container>
  );
};

export default OTPScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: hp(20),
  },

  heroImage: {
    width: wp(280),
    height: hp(200),
  },

  actionItem: {
    marginBottom: hp(24),
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: wp(6),
  },

  otpBox: {
    width: wp(81),
    height: wp(48),
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: palette.borderColor,
    fontSize: fp(22),
    fontWeight: '600',
    color: palette.title,
    backgroundColor: palette.transparent,
  },

  otpBoxFilled: {
    borderColor: palette.primary,
  },

  resendText: {
    marginTop: hp(24),
    fontSize: fp(14),
    color: palette.text,
  },

  resendLink: {
    color: palette.primary,
    fontWeight: '600',
  },

  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
