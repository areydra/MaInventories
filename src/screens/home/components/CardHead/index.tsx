import { Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';

export function CardHead({
  title,
  sub,
  onAll,
}: {
  title: string;
  sub?: string;
  onAll?: () => void;
}) {
  return (
    <View style={styles.cardHead}>
      <View style={styles.titleWrap}>
        <Text style={styles.cardTitle}>{title}</Text>
        {sub ? <Text style={styles.cardSub}>{sub}</Text> : null}
      </View>
      {onAll && (
        <TouchableOpacity
          onPress={onAll}
          activeOpacity={0.7}
        >
          <Text style={styles.seeAll}>Lihat semua</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
