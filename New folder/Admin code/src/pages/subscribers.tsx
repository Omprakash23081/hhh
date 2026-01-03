import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Card,
  CardContent,
  Typography,
} from '@mui/material';
import { commonPostMethodForCrudOperation } from 'src/utils/apiService';

interface Subscriber {
  email: string;
}


export default function Page() {
    const [subscriberList, setSubscriberList] = useState<Subscriber[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleSearchChange = (event: any) => {
    setSearchQuery(event.target.value);
    setPage(0);
  };

  const handleChangePage = (event: any, newPage: any) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: any) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredEmails = subscriberList.filter((item) =>
    item?.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fetchSubscribersList = async () => {
    try {
      const rawJSON = {
        getSubscriberList: true
      };
      const response = await commonPostMethodForCrudOperation(rawJSON);
      setSubscriberList(response)
    } catch (err) {
      console.log("err");

    }
  }
  useEffect(() => {
    fetchSubscribersList();
  }, [])

  return (
    <>
      <Helmet>
        <title>{`Subscribers - ${CONFIG.appName}`}</title>
      </Helmet>
      <Typography variant="h4" gutterBottom sx={{ marginLeft: 5 }}>
        Subscribers
      </Typography>
      <Card sx={{ backgroundColor: 'white', margin: 5 }}>
        <CardContent>
          <TextField
            variant="outlined"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{ marginBottom: 2, width: '25ch' }}
          />
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Email</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredEmails
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        '&:hover': {
                          backgroundColor: '#f5f5f5', // Light gray on hover
                        },
                      }}
                    >
                      <TableCell>{item.email}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredEmails.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </CardContent>
      </Card>
    </>
  );
}
