import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../utils/CustomButton';

const { width } = Dimensions.get('window');

function SplashScreen({ navigation }) {
  const imageAnim = useRef(new Animated.Value(width)).current;
  const textAnim = useRef(new Animated.Value(-width)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(imageAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(textAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowButton(true);

      Animated.timing(buttonOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    });
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#F5F5F5" barStyle="dark-content" />

      <View style={styles.container}>
        {/* Section 1 - Image */}
        <View style={styles.imageSection}>
          <Animated.View style={{ transform: [{ translateX: imageAnim }] }}>
            <Image
              //source={require('./assets/logo.png')}
              source={require('../../assets/logo.png')}
              style={styles.image}
            />
          </Animated.View>
        </View>

        {/* Section 2 - App Name */}
        <View style={styles.textSection}>
          <Animated.View style={{ transform: [{ translateX: textAnim }] }}>
            <Text style={styles.appName}>My Ecommerce App</Text>
          </Animated.View>
        </View>

        {/* Section 3 - Button */}
        <View style={styles.buttonSection}>
          {showButton && (
            <Animated.View style={{ opacity: buttonOpacity }}>
              <CustomButton
                title="Submit"
                onPress={() => navigation.replace('weburlpage')}
              />

              {/* <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.replace('weburlpage')}
              >
                <Text style={styles.buttonText}>Get Started</Text>
              </TouchableOpacity> */}
            </Animated.View>
          )}
        </View>

        {/* Section 4 - Version */}
        <View style={styles.versionSection}>
          <Text style={styles.version}>App version 1.0.0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default SplashScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  container: {
    flex: 1,
  },

  imageSection: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonSection: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  versionSection: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingRight: 15,
    paddingBottom: 10,
  },

  image: {
    width: 160,
    height: 160,
  },

  appName: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },

  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },

  version: {
    fontSize: 12,
    color: 'gray',
  },
});
