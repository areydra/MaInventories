import { useCallback, useState } from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchBar } from '@/components/SearchBar';
import styles from './styles';

export function PickerModal<T extends { id: number; name: string }>({
  title,
  items,
  selected,
  onPick,
  onClose,
  extra,
}: {
  title: string;
  items: T[];
  selected?: number;
  onPick: (item: T) => void;
  onClose: () => void;
  extra?: React.ReactNode;
}) {
  const [q, setQ] = useState('');
  const filtered = q ? items.filter((i) => i.name.toLowerCase().includes(q.toLowerCase())) : items;

  const renderSeparator = useCallback(() => <View style={styles.separator} />, []);

  return (
    <Modal
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.pickerRoot}>
        <View style={styles.pickerHeader}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.pickerClose}>Batal</Text>
          </TouchableOpacity>
          <Text style={styles.pickerTitle}>{title}</Text>
          {extra ?? <View style={styles.headerSpacer} />}
        </View>
        <View style={styles.searchWrap}>
          <SearchBar
            value={q}
            onChangeText={setQ}
          />
        </View>
        <FlatList
          data={filtered}
          keyExtractor={(i) => String(i.id)}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                onPick(item);
                onClose();
              }}
              style={[styles.pickerRow, item.id === selected && styles.pickerRowActive]}
              activeOpacity={0.7}
            >
              <Text style={[styles.pickerRowLabel, item.id === selected && styles.pickerRowLabelActive]}>
                {item.name}
              </Text>
              {item.id === selected && <Text style={styles.checkMark}>✓</Text>}
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={renderSeparator}
        />
      </SafeAreaView>
    </Modal>
  );
}
