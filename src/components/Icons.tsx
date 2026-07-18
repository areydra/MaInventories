import React from 'react';
import { Circle, Path, Rect, Svg } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const D = { lc: 'round' as const, lj: 'round' as const };

export function IconHome({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M3 11.5 12 4l9 7.5"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Path
        d="M5.5 10v9.5h13V10"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
    </Svg>
  );
}

export function IconList({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M8 6h12M8 12h12M8 18h12"
        stroke={color}
        strokeWidth={strokeWidth}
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

export function IconCash({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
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
        strokeWidth={strokeWidth}
      />
      <Circle
        cx={12}
        cy={12}
        r={2.8}
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  );
}

export function IconPeople({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Circle
        cx={9}
        cy={8}
        r={3.2}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M16 6.2A3 3 0 0 1 16 13M17 14c2.4.4 4 2.3 4 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconChevRight({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M9 5l7 7-7 7"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
    </Svg>
  );
}

export function IconCal({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Rect
        x={3.5}
        y={5}
        width={17}
        height={16}
        rx={3}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M3.5 9.5h17M8 3v4M16 3v4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconAlert({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M12 4.5 21 19.5H3L12 4.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Path
        d="M12 10v4.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Circle
        cx={12}
        cy={17.5}
        r={1.2}
        fill={color}
      />
    </Svg>
  );
}

export function IconTrend({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M4 16l5-5 4 3 7-8"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Path
        d="M16 6h4v4"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
    </Svg>
  );
}

export function IconFire({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M12 3c1 3-1.5 4-1.5 6.5A2.5 2.5 0 0 0 13 12c.5-1 .3-2 .3-2 1.7 1.2 3.2 3 3.2 5.5a4.5 4.5 0 1 1-9 0C7.5 8 12 7 12 3Z"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
    </Svg>
  );
}

export function IconBox({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M12 3 20.5 7.5v9L12 21l-8.5-4.5v-9L12 3Z"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Path
        d="M3.5 7.5 12 12l8.5-4.5M12 12v9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconShield({ size = 24, color = '#2563EB' }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      {/* Filled shield body */}
      <Path
        d="M12 2L4 5.5V11c0 5 3.5 8.8 8 10.5C16.5 19.8 20 16 20 11V5.5L12 2Z"
        fill={color}
      />
      {/* White lock body */}
      <Rect
        x={9.5}
        y={11.5}
        width={5}
        height={4}
        rx={1}
        fill="#fff"
      />
      {/* White lock shackle */}
      <Path
        d="M10.5 11.5v-1.8a1.5 1.5 0 0 1 3 0v1.8"
        stroke="#fff"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconBack({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M15 5l-7 7 7 7"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
    </Svg>
  );
}

export function IconBackspace({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7 6-7Z"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Path
        d="M12 9.5l5 5M17 9.5l-5 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconPlus({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M12 5v14M5 12h14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconPencil({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M4 20l4.5-1 9-9-3.5-3.5-9 9L4 20Z"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Path
        d="M13.5 6.5 17 10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconPrint({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M7 9V4h10v5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Rect
        x={4}
        y={9}
        width={16}
        height={8}
        rx={2}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M7 14h10v6H7z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconMinus({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M6 12h12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconCart({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M3 4h2.5l2 12h10l2-8H7"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Circle
        cx={9.5}
        cy={20}
        r={1.6}
        fill={color}
      />
      <Circle
        cx={17}
        cy={20}
        r={1.6}
        fill={color}
      />
    </Svg>
  );
}

export function IconPhone({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L21 15v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
    </Svg>
  );
}

export function IconPin({ size = 24, color = '#1A1A1E', strokeWidth = 2 }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"
        stroke={color}
        strokeWidth={strokeWidth}
        {...D}
      />
      <Circle
        cx={12}
        cy={10}
        r={2.5}
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  );
}
