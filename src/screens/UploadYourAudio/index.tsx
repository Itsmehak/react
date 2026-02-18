import { View, StyleSheet } from 'react-native';
import { hp, wp } from '../../utils';
import { Button } from '../../components/buttons';
import {
  Container,
  AppCard,
  AppHeader,
  AppFooter,
  AppStepper,
  AppTitle,
  AppDescription,
} from '../../components/common';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_NAMES } from '../../constants/screenNames';
import { UploadYourAudioScreenNavigationProp } from '../../navigation/types';
import { SVGS } from '../../constants/svgs';

const UploadYourAudioScreen = () => {
    const navigation = useNavigation<UploadYourAudioScreenNavigationProp>();
  
    return (
      <Container
        useGradient
        topSafeArea={true}
        renderHeader={
          <View>
            <AppHeader showBack={true} />
            <AppStepper
              steps={['Upload Your Video', 'Upload Your Audio']}
              currentStep={1}
              progress={0.8}
            />
          </View>
        }
        isScrollable={false}
      >
        <View style={styles.mainContainer}>
          <AppCard isShowRightIcon={true}>
            <View style={{ alignItems: 'center' }}>
  
              {/* Content Section */}
              <AppTitle title="Upload Your Audio" mB={hp(4)} />
  
              <AppDescription
                text="Now upload the required audio sample .
Ensure you’re in a quiet environment for best results."
                mB={hp(22)}
              />
              <SVGS.UPLOAD style={{ marginBottom: hp(22) }} width={wp(120)} height={hp(120)} />
              {/* Action Button */}
              <View style={styles.buttonRow}>
                <Button
                  title="Record Audio"
                  style={styles.flexButton}
                  onPress={() => navigation.navigate(SCREEN_NAMES.RECORD_AUDIO)}
                />
                <Button
                  title="Upload Audio"
                  variant="outline"
                  style={styles.flexButton}
                  onPress={() => navigation.navigate(SCREEN_NAMES.UPLOAD_VIDEO_FROM_DEVICE)}
                />
              </View>
  
              {/* Footer Text */}
              <AppFooter />
            </View>
          </AppCard>
        </View>
      </Container >
    );
  };
  
  export default UploadYourAudioScreen;
  
  /* ================= STYLES ================= */
  
  const styles = StyleSheet.create({
    mainContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  
    buttonRow: {
      flexDirection: 'row',
      width: '100%',
      marginBottom: hp(16),
      gap: wp(12),
    },
  
    flexButton: {
      flex: 1,
    },
  });