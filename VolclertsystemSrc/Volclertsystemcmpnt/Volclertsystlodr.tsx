// WelcomeLoader.tsx

import WebView from 'react-native-webview';
import {ImageBackground, ScrollView, StyleSheet, View} from 'react-native';
import React, {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';

const volcLertLoaderHTML = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    height: 100%;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* From Uiverse.io by mrhyddenn */
  .loader {
    width: 50px;
    height: 50px;
    display: inline-block;
    border: 5px solid rgb(255, 17, 0);
    border-radius: 50%;
    border-top-color: transparent;
    border-bottom-color: transparent;
    animation: rot5 1s infinite linear;
  }

  @keyframes rot5 {
    0% {
      transform: rotate(0);
    }

    50% {
      transform: rotate(180deg);
      border-top-color: rgb(139, 46, 46);
      border-bottom-color: rgb(243, 92, 33);
      border-right-color: transparent;
      border-left-color: transparent;
    }

    100% {
      transform: rotate(360deg);
    }
  }
</style>
</head>

<body>
  <div class="loader"></div>
</body>
</html>
`;

const Volclertsystlodr = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const volcLertTimer = setTimeout(() => {
      navigation.replace('Volclertsystonbrdn' as never);
    }, 6000);

    return () => clearTimeout(volcLertTimer);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../../elements/images/volclertsystloadrback.png')}
      style={styles.volcLertImageBackground}
      resizeMode="cover">
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.volcLertWebviewDock}>
          <WebView
            originWhitelist={['*']}
            source={{html: volcLertLoaderHTML}}
            style={styles.volcLertWebview}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Volclertsystlodr;

const styles = StyleSheet.create({
  volcLertImageBackground: {
    flex: 1,
  },
  volcLertWebviewDock: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  volcLertWebview: {
    backgroundColor: 'transparent',
    width: 260,
    height: 250,
  },
});
