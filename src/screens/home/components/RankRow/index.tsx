import { Text, View } from 'react-native';
import { ProductTile } from '@/components/ProductTile';
import styles from './styles';

export function RankRow({
  rank,
  name,
  right,
  showRank = true,
}: {
  rank: number;
  name: string;
  right: React.ReactNode;
  showRank?: boolean;
}) {
  return (
    <View style={[styles.rankRow, rank > 1 && styles.rankRowBorder]}>
      {showRank && (
        <Text style={[styles.rankNum, rank <= 3 && styles.rankNumTop]}>{rank}</Text>
      )}
      <ProductTile
        name={name}
        size={42}
      />
      <Text
        style={styles.rankName}
        numberOfLines={1}
      >
        {name}
      </Text>
      <View style={styles.right}>{right}</View>
    </View>
  );
}
