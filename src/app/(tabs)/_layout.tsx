import { Color, FontFamily } from '@/constants/theme';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Circle, Path, Rect, Svg } from 'react-native-svg';

// ── Stroke icons matching the MaInven Redesign exactly ───────────

function IconHome({ color }: { color: string }) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M3 11.5 12 4l9 7.5"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5.5 10v9.5h13V10"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function IconList({ color }: { color: string }) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M8 6h12M8 12h12M8 18h12"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Circle
        cx={3.5}
        cy={6}
        r={1.5}
        fill={color}
      />
      <Circle
        cx={3.5}
        cy={12}
        r={1.5}
        fill={color}
      />
      <Circle
        cx={3.5}
        cy={18}
        r={1.5}
        fill={color}
      />
    </Svg>
  );
}

function IconCash({ color }: { color: string }) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Rect
        x={2.5}
        y={6}
        width={19}
        height={12}
        rx={2.5}
        stroke={color}
        strokeWidth={2}
      />
      <Circle
        cx={12}
        cy={12}
        r={2.8}
        stroke={color}
        strokeWidth={2}
      />
    </Svg>
  );
}

function IconPeople({ color }: { color: string }) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Circle
        cx={9}
        cy={8}
        r={3.2}
        stroke={color}
        strokeWidth={2}
      />
      <Path
        d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M16 6.2A3 3 0 0 1 16 13M17 14c2.4.4 4 2.3 4 5"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function IconSettings({ color }: { color: string }) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Circle
        cx={12}
        cy={12}
        r={3}
        stroke={color}
        strokeWidth={2}
      />
      <Path
        d="M12 3.5v2.4M12 18.1v2.4M20.5 12h-2.4M5.9 12H3.5M17.7 6.3l-1.7 1.7M8 16l-1.7 1.7M17.7 17.7 16 16M8 8 6.3 6.3"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          elevation: 0,
          shadowOpacity: 0,
          paddingBottom: bottom,
          height: 56 + bottom,
        },
        tabBarActiveTintColor: Color.accent,
        tabBarInactiveTintColor: Color.ink3,
        tabBarLabelStyle: {
          fontFamily: FontFamily.bold,
          fontSize: 11,
          marginTop: 2,
        },
        tabBarItemStyle: {
          borderRadius: 12,
          marginHorizontal: 2,
          paddingVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Beranda',
          tabBarIcon: ({ color }) => <IconHome color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="product"
        options={{
          title: 'Produk',
          tabBarIcon: ({ color }) => <IconList color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="transaction"
        options={{
          title: 'Transaksi',
          tabBarIcon: ({ color }) => <IconCash color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Kontak',
          tabBarIcon: ({ color }) => <IconPeople color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Pengaturan',
          tabBarIcon: ({ color }) => <IconSettings color={color as string} />,
        }}
      />
    </Tabs>
  );
}
