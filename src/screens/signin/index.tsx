import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { Color } from '@/constants/theme';
import { useAuth } from './hooks/useAuth';
import styles from './styles';

export default function SignInScreen() {
  const { state, tryAuth } = useAuth();

  return (
    <View style={styles.root}>
      {state === 'loading' ? (
        <>
          <ActivityIndicator
            size="large"
            color={Color.accent}
          />
          <Text style={styles.msg}>Menghubungkan...</Text>
        </>
      ) : (
        <>
          <Text style={styles.errTitle}>Gagal terhubung</Text>
          <Text style={styles.errSub}>Periksa koneksi internet Anda</Text>
          <TouchableOpacity
            onPress={tryAuth}
            style={styles.retryBtn}
            activeOpacity={0.8}
          >
            <Text style={styles.retryLabel}>Coba Lagi</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}
