import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ListRenderItemInfo,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle, Rect, Path, Ellipse } from 'react-native-svg';

const { width } = Dimensions.get('window');

const CORAL = '#e8623a';
const CORAL_LIGHT = '#f5dbc8';
const TEXT_MUTED = '#888';

interface Slide {
  id: string;
  title: string;
  description: string;
  illustration: React.ReactNode;
}

function IlloOne() {
  return (
    <Svg width={200} height={200} viewBox="0 0 200 200">
      <Ellipse cx={100} cy={170} rx={70} ry={10} fill="#f0ece8" />
      <Circle cx={105} cy={90} r={58} fill={CORAL_LIGHT} />
      <Circle cx={105} cy={90} r={40} fill={CORAL} opacity={0.85} />
      <Rect x={68} y={72} width={74} height={52} rx={6} fill="#fff" opacity={0.9} />
      <Rect x={76} y={82} width={30} height={4} rx={2} fill={CORAL} />
      <Rect x={76} y={90} width={50} height={3} rx={2} fill="#ddd" />
      <Rect x={76} y={97} width={40} height={3} rx={2} fill="#ddd" />
      <Rect x={76} y={104} width={44} height={3} rx={2} fill="#ddd" />
      <Circle cx={76} cy={67} r={12} fill={CORAL_LIGHT} stroke={CORAL} strokeWidth={1.5} />
      <Rect x={70} y={63} width={12} height={8} rx={6} fill={CORAL} />
      <Circle cx={76} cy={66} r={3} fill="#fff" />
      <Circle cx={136} cy={88} r={10} fill={CORAL_LIGHT} stroke={CORAL} strokeWidth={1.5} />
      <Rect x={130} y={84} width={12} height={8} rx={6} fill="#333" />
      <Circle cx={136} cy={87} r={3} fill="#fff" />
      <Path d="M88 130 Q105 120 122 130" stroke={CORAL} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Circle cx={76} cy={135} r={8} fill={CORAL_LIGHT} />
      <Circle cx={136} cy={130} r={8} fill={CORAL_LIGHT} />
      <Rect x={88} y={148} width={34} height={20} rx={4} fill={CORAL} />
      <Rect x={92} y={152} width={26} height={3} rx={2} fill="#fff" opacity={0.7} />
      <Rect x={96} y={158} width={18} height={3} rx={2} fill="#fff" opacity={0.7} />
    </Svg>
  );
}

function IlloTwo() {
  return (
    <Svg width={200} height={200} viewBox="0 0 200 200">
      <Ellipse cx={100} cy={175} rx={65} ry={8} fill="#f0ece8" />
      <Rect x={55} y={48} width={90} height={120} rx={8} fill={CORAL_LIGHT} />
      <Rect x={60} y={53} width={80} height={110} rx={6} fill="#fff" stroke="#e8d0c0" strokeWidth={1} />
      <Rect x={68} y={62} width={50} height={5} rx={2} fill={CORAL} />
      <Rect x={68} y={72} width={60} height={3} rx={2} fill="#ddd" />
      <Rect x={68} y={79} width={55} height={3} rx={2} fill="#ddd" />
      <Rect x={68} y={86} width={58} height={3} rx={2} fill="#ddd" />
      <Rect x={68} y={96} width={40} height={3} rx={2} fill="#ddd" />
      <Rect x={68} y={103} width={52} height={3} rx={2} fill="#ddd" />
      <Rect x={68} y={110} width={44} height={3} rx={2} fill="#ddd" />
      <Rect x={68} y={120} width={60} height={16} rx={8} fill={CORAL} />
      <Rect x={74} y={125} width={48} height={3} rx={2} fill="#fff" opacity={0.8} />
      <Circle cx={148} cy={78} r={22} fill={CORAL_LIGHT} stroke={CORAL} strokeWidth={1.5} />
      <Rect x={140} y={68} width={16} height={20} rx={8} fill="#333" />
      <Circle cx={148} cy={77} r={5} fill="#fff" />
      <Path d="M136 105 L148 95 L160 105" stroke={CORAL} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={42} y={90} width={24} height={30} rx={4} fill={CORAL_LIGHT} stroke="#ddc8b8" strokeWidth={1} />
      <Rect x={46} y={98} width={6} height={6} rx={1} fill={CORAL} opacity={0.6} />
      <Rect x={54} y={98} width={8} height={2} rx={1} fill="#ccc" />
      <Rect x={54} y={103} width={8} height={2} rx={1} fill="#ccc" />
    </Svg>
  );
}

function IlloThree() {
  return (
    <Svg width={200} height={200} viewBox="0 0 200 200">
      <Ellipse cx={100} cy={175} rx={70} ry={8} fill="#f0ece8" />
      <Rect x={30} y={75} width={100} height={70} rx={8} fill={CORAL_LIGHT} stroke="#e0c8b4" strokeWidth={1} />
      <Rect x={36} y={81} width={88} height={58} rx={5} fill="#fff" />
      <Rect x={42} y={88} width={40} height={4} rx={2} fill={CORAL} />
      <Rect x={42} y={96} width={70} height={3} rx={2} fill="#eee" />
      <Rect x={42} y={103} width={60} height={3} rx={2} fill="#eee" />
      <Rect x={42} y={110} width={65} height={3} rx={2} fill="#eee" />
      <Rect x={42} y={117} width={35} height={3} rx={2} fill="#eee" />
      <Rect x={100} y={90} width={18} height={28} rx={3} fill={CORAL_LIGHT} stroke="#e0c8b4" strokeWidth={1} />
      <Rect x={103} y={94} width={12} height={20} rx={2} fill="#fff" />
      <Rect x={105} y={97} width={4} height={4} rx={1} fill="#eee" />
      <Rect x={105} y={104} width={4} height={4} rx={1} fill="#eee" />
      <Circle cx={158} cy={140} r={20} fill={CORAL_LIGHT} stroke={CORAL} strokeWidth={1.5} />
      <Rect x={150} y={130} width={16} height={20} rx={8} fill="#222" />
      <Circle cx={158} cy={139} r={4} fill="#fff" />
      <Path d="M148 155 Q158 148 168 155" stroke={CORAL} strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <Rect x={48} y={155} width={14} height={22} rx={3} fill={CORAL_LIGHT} stroke="#ddc0a8" strokeWidth={1} />
      <Rect x={51} y={159} width={8} height={14} rx={2} fill="#fff" />
      <Rect x={53} y={162} width={4} height={3} rx={1} fill="#eee" />
      <Rect x={53} y={167} width={4} height={3} rx={1} fill="#eee" />
    </Svg>
  );
}

const slides: Slide[] = [
  {
    id: '1',
    title: 'Build your digital world\nwith Basket',
    description: 'Basket helps you organize your projects, collaborate with your team.',
    illustration: <IlloOne />,
  },
  {
    id: '2',
    title: 'Have your office in\nyour pocket',
    description:
      'Basket packs your entire digital headquarters right into your phone, keeping you productive on the move.',
    illustration: <IlloTwo />,
  },
  {
    id: '3',
    title: 'All your digital office\nneeds in one place',
    description:
      'Stop bouncing between dozens of tools. Basket simplifies your digital workspace.',
    illustration: <IlloThree />,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const isLast = currentIndex === slides.length - 1;

  const handleNext = () => {
    if (isLast) {
      router.replace('/(auth)/login');
    } else {
      const next = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: next, animated: true });
      setCurrentIndex(next);
    }
  };

  const handleSkip = () => {
    router.replace('/(auth)/login');
  };

  const renderItem = ({ item }: ListRenderItemInfo<Slide>) => (
    <View style={styles.slide}>
      <View style={styles.illustrationContainer}>{item.illustration}</View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.container}>
        {/* Skip */}
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>skip</Text>
        </TouchableOpacity>

        {/* Slides */}
        <FlatList
          ref={flatListRef}
          data={slides}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEnabled={false}
          style={styles.flatList}
        />

        {/* Dots */}
        <View style={styles.dotsContainer}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === currentIndex && styles.dotActive]}
            />
          ))}
        </View>

        {/* Next / Get Started button */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.85}>
          <View style={styles.nextCircle}>
            <Text style={styles.nextArrow}>→</Text>
          </View>
          <Text style={styles.nextText}>{isLast ? 'Get Started' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  skipBtn: {
    alignSelf: 'flex-end',
    padding: 16,
  },
  skipText: {
    color: CORAL,
    fontSize: 14,
    fontWeight: '700',
  },
  flatList: {
    flex: 1,
  },
  slide: {
    width,
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  illustrationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    paddingBottom: 12,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: CORAL,
    textAlign: 'center',
    lineHeight: 30,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: TEXT_MUTED,
    textAlign: 'center',
    lineHeight: 22,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 20,
  },
  dot: {
    width: 22,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#e0ddd8',
  },
  dotActive: {
    width: 28,
    backgroundColor: CORAL,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CORAL,
    marginHorizontal: 28,
    marginBottom: 28,
    borderRadius: 50,
    paddingVertical: 16,
    gap: 10,
  },
  nextCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextArrow: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  nextText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});