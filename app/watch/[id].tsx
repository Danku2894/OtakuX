import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import * as ScreenOrientation from 'expo-screen-orientation';

// Demo video URL (Big Buck Bunny) - HTTPS
const DEMO_VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

export default function WatchScreen() {
  const router = useRouter();
  
  const player = useVideoPlayer(DEMO_VIDEO, player => {
    player.loop = true;
    player.play();
  });

  useEffect(() => {
    // 1. Lock to Landscape on mount
    const lockLandscape = async () => {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    };
    lockLandscape();

    // 2. Unlock/Lock Portrait on unmount
    return () => {
      const lockPortrait = async () => {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
      };
      lockPortrait();
    };
  }, []);

  const handleBack = () => {
       router.back();
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar hidden />
      
      <VideoView 
        player={player} 
        style={styles.video} 
        allowsPictureInPicture
        nativeControls={true} // ensure native controls are enabled
      />

      <TouchableOpacity style={styles.closeButton} onPress={handleBack}>
        <FontAwesome name="times" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%', 
  },
  closeButton: {
      position: 'absolute',
      top: 40, 
      left: 40,
      padding: 10,
      backgroundColor: 'rgba(0,0,0,0.5)',
      borderRadius: 20,
      zIndex: 100, 
  }
});
