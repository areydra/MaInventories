import { Modal } from 'react-native';
import { SubScreen } from '@/components/SubScreen';

export function SubModal({
  visible,
  onBack,
  title,
  sub,
  children,
}: {
  visible: boolean;
  onBack: () => void;
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onBack}
    >
      <SubScreen
        title={title}
        sub={sub}
        onBack={onBack}
      >
        {children}
      </SubScreen>
    </Modal>
  );
}
