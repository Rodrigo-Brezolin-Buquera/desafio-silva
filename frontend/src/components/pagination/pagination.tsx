import { Stack, Pagination } from '@mui/material';

type PaginationComponentProps = {
  onPageChange: (page: number) => void;
  page: number;
  pageCount: number;
};

export const PaginationComponent = ({
  onPageChange,
  page,
  pageCount,
}: PaginationComponentProps) => {
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    onPageChange(value);
  };
  return (
    <Stack spacing={2} alignItems="center">
      <Pagination
        count={pageCount}
        page={page}
        onChange={handleChange}
        color="primary"
        variant="outlined"
        shape="rounded"
      />
    </Stack>
  );
};
