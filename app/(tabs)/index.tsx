import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { View } from 'react-native';

//Component test 
import Cat from '@/components/Cat/cat';
import Cat1 from '@/components/Cat/cat1';

// Use Jsx 
import Index from '@/components/Jsx/index';
import Index2 from '@/components/Jsx/index2';

//Multiple Component
import IndexMultiComponent1 from '@/components/MultiComponent/index';
import IndexMultiComponent2 from '@/components/MultiComponent/index2';

// Props
import IndexProps1 from '@/components/Props/indexProps1';
import IndexProps2 from '@/components/Props/indexProps2';

// State
import IndexState1 from '@/components/State/indexState1';
import IndexState2 from '@/components/State/indexState2';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>

      {/* Component test */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
        <Cat />
        <Cat1 />
      </View>

      {/* Use Jsx */}
      <View style={{ backgroundColor: 'white' }}>
        <Index />
        <Index2 />
      </View>

      {/* multiComponent test */}
      <View>
        <IndexMultiComponent1 />
        <IndexMultiComponent2 />
      </View>

      {/* props */}
       <View style={{ backgroundColor: 'white' }}>
        <IndexProps1 />
        <IndexProps2 />
      </View>

      <View style={{ backgroundColor: 'white' }}>
        <IndexState1 />
        <IndexState2 />
      </View> 
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
