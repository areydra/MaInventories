import { StyleSheet } from 'react-native';
import { Color, Radius, Shadow } from '@/constants/theme';

const styles = StyleSheet.create({
  card: {
    backgroundColor: Color.card,
    borderRadius: Radius.card,
    padding: 20,
    ...Shadow.card,
  },
});

export default styles;
