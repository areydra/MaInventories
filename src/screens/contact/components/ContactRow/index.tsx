import { IconChevRight, IconMinus, IconPhone, IconPin } from '@/components/Icons';
import { Color, tintFor } from '@/constants/theme';
import { Text, TouchableOpacity, View } from 'react-native';
import type { Contact } from '../../types';
import styles from './styles';

export function ContactRow({
  contact,
  onEdit,
  onDelete,
  editMode,
}: {
  contact: Contact;
  onEdit: () => void;
  onDelete: () => void;
  editMode: boolean;
}) {
  const [bg, fg] = tintFor(contact.name);
  return (
    <View style={styles.row}>
      {editMode && (
        <TouchableOpacity
          onPress={onDelete}
          style={styles.deleteBtn}
          activeOpacity={0.7}
        >
          <IconMinus
            size={18}
            color="#fff"
            strokeWidth={2.5}
          />
        </TouchableOpacity>
      )}
      <View style={[styles.avatar, { backgroundColor: bg }]}>
        <Text style={[styles.avatarText, { color: fg }]}>{contact.name[0].toUpperCase()}</Text>
      </View>
      <TouchableOpacity
        onPress={onEdit}
        style={{ flex: 1 }}
        activeOpacity={0.7}
      >
        <Text style={styles.contactName}>{contact.name}</Text>
        {(contact.location || contact.phoneNumber) && (
          <View style={styles.contactMeta}>
            {contact.location ? (
              <View style={styles.metaRow}>
                <IconPin
                  size={13}
                  color={Color.ink3}
                  strokeWidth={1.8}
                />
                <Text style={styles.metaText}>{contact.location}</Text>
              </View>
            ) : null}
            {contact.phoneNumber ? (
              <View style={styles.metaRow}>
                <IconPhone
                  size={13}
                  color={Color.ink3}
                  strokeWidth={1.8}
                />
                <Text style={styles.metaText}>{contact.phoneNumber}</Text>
              </View>
            ) : null}
          </View>
        )}
      </TouchableOpacity>
      {!editMode && (
        <IconChevRight
          size={20}
          color={Color.ink3}
          strokeWidth={1.8}
        />
      )}
    </View>
  );
}
