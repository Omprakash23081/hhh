
/* eslint-disable */

import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import { DashboardContent } from 'src/layouts/dashboard';
import { Button, Modal, Box } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { readFileAsBase64 } from 'src/utils/storage';
import { commonPostMethodForCrudOperation } from 'src/utils/apiService';

// Custom card component
//@ts-ignore
const CustomCard = ({ title, total, icon, color, children, height }) => {
  const totalColor = total === "Yes" ? "green" : total === "No" ? "red" : "inherit";

  return (
    <div style={{
      padding: 16,
      border: `1px solid ${color || '#ccc'}`,
      borderRadius: 8,
      textAlign: 'center',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      height: height || 'auto',
    }}>
      <div style={{ marginBottom: 8 }}>{icon}</div>
      <Typography variant="h6">{title}</Typography>
      <Typography variant="body1" style={{ color: totalColor, marginTop: 8 }}>
        {total}
      </Typography>
      {children}
    </div>
  );
};

interface Subscriber {
  email: string;
}

export function OverviewAnalyticsView() {
  const [catalogFile, setCatalogFile] = useState(null);
  const [newsletterFile, setNewsletterFile] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [uploadType, setUploadType] = useState(null);
  const [hasCatalogueUploaded, setHasCatalogueUploaded] = useState(false);
  const [hasNewsletterUploaded, setHasNewsletterUploaded] = useState(false);
  const [subscriberList, setSubscriberList] = useState<Subscriber[]>([]);

  const checkHasCatalogueUploaded = async () => {
    try {
      const response = await fetch('https://lpodw9qjh7.execute-api.eu-north-1.amazonaws.com/production/products?catalogue=true');
      const data = await response.json();

      if (data.catalogueUrl) {
        setHasCatalogueUploaded(true);
      } else {
        setHasCatalogueUploaded(false);

      }
    } catch (error) {
      setHasCatalogueUploaded(false);

    }
  }

  const checkHasNewsletterUploaded = async () => {
    try {
      const response = await fetch('https://lpodw9qjh7.execute-api.eu-north-1.amazonaws.com/production/products?newsletter=true');
      const data = await response.json();

      if (data.newsletterUrl) {
        setHasNewsletterUploaded(true);
      } else {
        setHasNewsletterUploaded(false);

      }
    } catch (error) {
      setHasNewsletterUploaded(false);

    }
  }
  
  const fetchSubscribersList=async()=>{
    try{
      const rawJSON = {
        getSubscriberList: true
      };
      const response = await commonPostMethodForCrudOperation(rawJSON); 
      setSubscriberList(response)
    }catch(err){
      console.log("err");
      
    }
  }

  useEffect(() => {
    checkHasCatalogueUploaded();
    checkHasNewsletterUploaded();
    fetchSubscribersList();
  }, [])


  const handleFileChange = (event: any) => {
    const file = event.target.files[0];
    const validTypes = [
      'application/pdf'
    ];
    const maxSize = 20 * 1024 * 1024; // 10MB

    if (file) {
      if (!validTypes.includes(file.type)) {
        toast.error('Please upload PDF file')
        return;
      }

      if (file.size > maxSize) {
        alert('File size should not exceed 20MB.');
        return;
      }

      if (uploadType === 'catalogue') {
        setCatalogFile(file);
        alert(`Catalogue file ${file.name} selected successfully!`);
      } else if (uploadType === 'newsletter') {
        setNewsletterFile(file);
        alert(`Newsletter file ${file.name} selected successfully!`);
      }
    }
  };

  // Table component to display subscriber emails
const EmailTable = () => {
  const navigate = useNavigate();
  return (
    <div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Email</th>
          </tr>
        </thead>
        <tbody>
          {subscriberList.slice(0, 5).map((item, index) => (
            <tr key={index}>
              
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item?.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Centered View All button */}
      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <Button variant="contained" color="success"
          onClick={() => navigate('/subscribers')}
        >
          View All
        </Button>
      </div>
    </div>
  )
};

  const handleUploadClick = (type: any) => {
    setUploadType(type);
    setOpenModal(true);
  };

  // const handleSubmit = async () => {

  //   const file = uploadType === 'catalogue' ? catalogFile : newsletterFile;
  //   if (file) {

  //     try {
  //       const rawJSON = {
  //         uploadType: uploadType === 'catalogue' ? 'catalogue' : 'newsletter',
  //         uploadFileType: "application/pdf"
  //       };

  //       const response = await commonPostMethodForCrudOperation(rawJSON);
  //       console.log("response the presignedurl", response.uploadUrl);

  //       // toast.success('Catalogue uploaded successfully.');
  //       // await checkHasCatalogueUploaded();
  //     } catch (error) {
  //       console.log("ErrorUploadingCatalogue", error);
  //     }
  //   } else {
  //     alert(`Please select a ${uploadType} file to upload.`);
  //   }
  //   setOpenModal(false);
  // };

  const handleSubmit = async () => {
    const file = uploadType === 'catalogue' ? catalogFile : newsletterFile;

    if (file) {
      try {
        
        const rawJSON = {
          uploadType: uploadType === 'catalogue' ? 'catalogue' : 'newsletter',
          uploadFileType: "application/pdf"
        };

        // Making API call to get the signed URL for S3 upload
        const response = await commonPostMethodForCrudOperation(rawJSON); 
        const { uploadUrl } = response; 

        console.log("uploadUrl",uploadUrl);
        console.log("file",file);

        

        const uploadResponse = await fetch(uploadUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': "application/pdf", 
          },
          body: file,
        });
        console.log("uploadResponse",uploadResponse);


        if (!uploadResponse.ok) {
          throw new Error('File upload failed.');
        }

        toast.success(uploadType === 'catalogue' ? 'Catalogue uploaded successfully.':'Newsletter uploaded successfully.');
        setOpenModal(false); 
         await checkHasCatalogueUploaded(); 
        await checkHasNewsletterUploaded();
      } catch (error) {
        console.log("err",error);
        
        toast.error(`Error uploading ${uploadType}: ${error.message}`);
      }
    } else {
      alert(`Please select a ${uploadType} file to upload.`);
    }
  };


  return (
    <DashboardContent maxWidth="xl">
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
        Hi, Welcome back 👋
      </Typography>

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <CustomCard
            title="Newly Subscribed"
            total={subscriberList?.length}
            icon={<img alt="icon" src="/assets/icons/glass/ic-glass-bag.svg" />}
            color="primary" children={undefined} height={undefined} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <CustomCard
            title="Total Subscribers"
            total={subscriberList?.length}
            icon={<img alt="icon" src="/assets/icons/glass/ic-glass-buy.svg" />}
            color="secondary" children={undefined} height={undefined} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <CustomCard
            title="Catalogue Uploaded"
            total={hasCatalogueUploaded ? 'Yes' : 'No'}
            icon={<img alt="icon" src="/assets/icons/glass/ic-glass-file.svg" />}
            color="success" children={undefined} height={undefined} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <CustomCard
            title="Newsletter"
            total={hasNewsletterUploaded ? 'Yes' : 'No'}
            icon={<img alt="icon" src="/assets/icons/glass/ic-glass-file.svg" />}
            color="warning" children={undefined} height={undefined}
          />
        </Grid>
        
      </Grid>

      {/* New Grid Container for additional cards */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid xs={12} sm={6}>
          <CustomCard title="Subcribers" color="default" height={undefined} total={undefined} icon={undefined} >
            <EmailTable />
          </CustomCard>
        </Grid>

        <Grid xs={12} sm={6}>
          <CustomCard title="Upload Options" color="default" height="250px" total={undefined} icon={undefined} >
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
            }}>
              <Button variant="contained" color="primary" sx={{ mb: 1 }} onClick={() => handleUploadClick('catalogue')}>
                Upload Catalogue
              </Button>
              <Button variant="contained" color="secondary" onClick={() => handleUploadClick('newsletter')}>
                Upload Newsletter
              </Button>
            </div>
          </CustomCard>
        </Grid>
      </Grid>

      {/* Modal for file upload */}
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 300,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
        }}>
          <Typography id="modal-title" variant="h6" component="h2">
            {uploadType === 'catalogue' ? 'Upload Catalogue' : 'Upload Newsletter'}
          </Typography>
          <input
            type="file"
            // accept=".pdf, .ppt, .docx, .doc"
            accept=".pdf"
            onChange={handleFileChange}
            style={{ margin: '20px 0' }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="contained" onClick={handleSubmit}>
              Submit
            </Button>
          </div>
        </Box>
      </Modal>
    </DashboardContent>
  );
}
