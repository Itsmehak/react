import { View, StyleSheet } from 'react-native';
import { hp, wp } from '../../utils';
import { Button } from '../../components/buttons';
import {
  Container,
  AppHeader,
  AppFooter,
  AppCard,
  AppTitle,
  AppDescription,
} from '../../components/common';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_NAMES } from '../../constants/screenNames';
import { OnboardingScreenNavigationProp } from '../../navigation/types';
import { SVGS } from '../../constants/svgs';

const OnboardingScreen = () => {
  const navigation = useNavigation<OnboardingScreenNavigationProp>();

  return (
    <Container
      useGradient
      topSafeArea={true}
      renderHeader={<AppHeader showBack={false} />}
      isScrollable={false}
    >
      <View style={styles.mainContainer}>
        <AppCard>
          <View style={{ alignItems: 'center' }}>
            {/* Logo Section */}
            <View style={styles.logoRow}>
              <SVGS.SPLASH_LOGO width={wp(140)} height={hp(40)} />
            </View>

            {/* Content Section */}
            <AppTitle title="Complete Your Enrollment" mB={hp(4)} />

            <AppDescription
              text="You’re just a few steps away from completing your enrollment. To get started, simply click the secure link sent to your email. There’s no need to create an account or log in—just follow the guided steps to complete your enrollment quickly and easily."
              mB={hp(22)}
            />

            {/* Action Button */}
            <View style={styles.buttonContainer}>
              <Button
                title="Proceed"
                fullWidth
                onPress={() => navigation.navigate(SCREEN_NAMES.UPLOAD_YOUR_VIDEO)}
              />
            </View>

            {/* Footer Text */}
            <AppFooter />
          </View>
        </AppCard>
      </View>
    </Container>
  );
};

export default OnboardingScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoRow: {
    marginBottom: hp(16),
    alignItems: 'center',
  },

  buttonContainer: {
    width: '100%',
    marginBottom: hp(16),
  },
});
