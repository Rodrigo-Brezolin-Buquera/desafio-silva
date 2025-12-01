import { useState } from 'react';


export type UseModalRerturn = {
  openModal: boolean;
  handleOpen: () => void;
  handleClose: () => void;
};

export const useModal = (initialState:any = null) => {
  const [openModal, setOpenModal] = useState(false);
  const [data, setData] = useState<any | null>(initialState);

  const clear = () =>  setData(null);

  const handleOpen = () => setOpenModal(true);
  const handleClose = () => setOpenModal(false);

  const handleOpenWithData = (value: any) => {
    setData(value);
    handleOpen()
  };

  const handleCloseAndClear = () => {
    setOpenModal(false);;
    clear()
  };

  return {
    openModal,
    data,
    handleOpen,
    handleOpenWithData,
    handleClose,
    handleCloseAndClear,
    clear,
  };
};
