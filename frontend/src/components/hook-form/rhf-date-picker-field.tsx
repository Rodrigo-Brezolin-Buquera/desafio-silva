import 'dayjs/locale/pt-br';
import * as React from 'react';
import { Controller } from 'react-hook-form'; // Importa o idioma português
import { Box, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

interface RHFDatePickerProps {
  name: string;
  control: any;
  label?: string;
  labelTypograph: string;
}

const RHFDatePicker: React.FC<RHFDatePickerProps> = ({ name, control, label, labelTypograph }) => (
  <Box sx={{ width: '100%' }}>
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="pt-br">
      <Typography variant="body2" fontWeight="bold" mb={0.5}>
        {labelTypograph}:
      </Typography>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <DatePicker
            label={label || ''}
            value={field.value}
            onChange={(newValue) => field.onChange(newValue)}
            sx={{ width: '100%' }}
          />
        )}
      />
    </LocalizationProvider>
  </Box>
);

export default RHFDatePicker;
