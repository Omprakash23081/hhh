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
  Box,
  Modal

} from '@mui/material';
import { commonPostMethodForCrudOperation } from 'src/utils/apiService';

interface enquiry {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  message: string;
}

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '60%',
  height: '70%',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  overflow: 'auto',
};


export default function Page() {
  const [enquiryList, setEnquiryList] = useState<enquiry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openModal, setOpenModal] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState<enquiry>({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    message: ''
  });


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

  const filteredEmails = enquiryList.filter((item) =>
    item?.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const truncateMessage = (message: string) =>
    message.length > 10 ? `${message.substring(0, 10)}...` : message;

  const handleRowClick = (data: any) => {
    setSelectedEnquiry(data);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedEnquiry({
      email: '',
      firstName: '',
      lastName: '',
      phone: '',
      message: ''
    });
  };

  const fetchSubscribersList = async () => {
    try {
      const rawJSON = {
        getEnquiryList: true
      };
      const response = await commonPostMethodForCrudOperation(rawJSON);
      console.log("res", response);

      setEnquiryList(response)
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
        <title>{`Enquiries - ${CONFIG.appName}`}</title>
      </Helmet>
      <Typography variant="h4" gutterBottom sx={{ marginLeft: 5 }}>
        Enquiries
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
                  <TableCell>First Name</TableCell>
                  <TableCell>Last Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Message</TableCell>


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
                      onClick={() => handleRowClick(item)}
                    >
                      <TableCell>{item.firstName}</TableCell>
                      <TableCell>{item.lastName}</TableCell>
                      <TableCell>{item.email}</TableCell>
                      <TableCell>{item.phone}</TableCell>
                      <TableCell>{truncateMessage(item.message)}</TableCell>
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

      <Modal
        open={openModal}
        onClose={handleCloseModal}
      >
        <Box sx={modalStyle}>
          {selectedEnquiry && (
            <>
              <Typography variant="h6">Enquiry Details</Typography>
              <Typography sx={{ marginBottom: 2, marginTop: 4 }}>

                <strong>First Name:</strong> {selectedEnquiry.firstName}
              </Typography>
              <Typography sx={{ marginBottom: 2 }}>
                <strong>Last Name:</strong> {selectedEnquiry.lastName}
              </Typography>
              <Typography sx={{ marginBottom: 2 }}>
                <strong>Email:</strong> {selectedEnquiry.email}
              </Typography>
              <Typography sx={{ marginBottom: 2 }}>
                <strong>Phone:</strong> {selectedEnquiry.phone}
              </Typography>
              <Typography sx={{ marginBottom: 2 }}>
                <strong>Message:</strong> {selectedEnquiry.message}
              </Typography>
            </>
          )}
        </Box>
      </Modal>
    </>
  );
}
