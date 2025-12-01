import { useState } from 'react';
import { useToast } from '../../contexts/toast-context';
import { useBoolean } from '../../hooks/use-boolean';



type useModalChangeProps = {
  refresh: () => void;
  serviceFunction: (id: number, ...args: any[]) => Promise<{ data: any }>;
};

export const useModalService = (
  { refresh, serviceFunction }: useModalChangeProps,
  initialId = 0
) => {
  const [openModal, setOpenModal] = useState(false);
  const [id, setId] = useState<number>(initialId);
  const { value: isLoading, onToggle: toggleLoading } = useBoolean();
  const { success, error } = useToast();

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  const handleId = (value: number) => {
    setId(value);
    handleOpenModal();
  };

  const handleAction = async (...args: any[]) => {
    try {
      toggleLoading();
      const response = await serviceFunction(id, ...args);
      toggleLoading();
      success(`Item deletado`);
      refresh();
      handleCloseModal();
    } catch (e) {
      console.error(e);
      error('Erro inesperado');
      toggleLoading();
      // handleCloseModal();
    }
  };

  const modalProps = {
    openModal,
    handleAction,
    handleOpenModal,
    handleCloseModal,
    isLoading,
  };

  return {
    handleId,
    modalProps,
  };
};
