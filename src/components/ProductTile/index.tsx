import { initials, tintFor } from '@/constants/theme';
import { Image, Text, View } from 'react-native';
import styles from './styles';

interface ProductTileProps {
  name: string;
  imageUri?: string | null;
  size?: number;
}

export function ProductTile({ name, imageUri, size = 46 }: ProductTileProps) {
  const [bg, fg] = tintFor(name);
  const radius = size * 0.28;

  if (imageUri) {
    return (
      <Image
        source={{ uri: imageUri }}
        style={{ width: size, height: size, borderRadius: radius }}
      />
    );
  }

  return (
    <View
      style={[
        styles.tile,
        { width: size, height: size, borderRadius: radius, backgroundColor: bg },
      ]}
    >
      <Text style={[styles.label, { fontSize: size * 0.34, color: fg }]}>
        {initials(name)}
      </Text>
    </View>
  );
}
