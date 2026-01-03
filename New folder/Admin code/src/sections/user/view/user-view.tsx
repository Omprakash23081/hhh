/* eslint-disable */

import { useState, useCallback, useEffect } from 'react';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import { _users } from 'src/_mock';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import DeleteIcon from '@mui/icons-material/Delete';

import { DashboardContent } from 'src/layouts/dashboard';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Typography,
  Box,
  InputLabel,
  Select,
} from '@mui/material';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import { TableNoData } from '../table-no-data';
import { UserTableRow } from '../user-table-row';
import { UserTableHead } from '../user-table-head';
import { TableEmptyRows } from '../table-empty-rows';
import { UserTableToolbar } from '../user-table-toolbar';
import { emptyRows, applyFilter, getComparator } from '../utils';
import DOMPurify from 'dompurify';
import type { UserProps } from '../user-table-row';
import { commonPostMethodForCrudOperation, getProducts } from 'src/utils/apiService';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Import React Quill styles
import { readFileAsBase64 } from 'src/utils/storage';
// ----------------------------------------------------------------------



const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    [{ 'font': [] }],                           // Font family options
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'color': [] }, { 'background': [] }],   // Color options
    [{ 'list': 'ordered' }, { 'list': 'bullet' }], // Numbered and bullet lists
    [{ 'align': [] }],                          // Alignment options
    ['clean'],                                  // Remove formatting button
  ],
};

export function UserView() {
  const table = useTable();

  const [filterName, setFilterName] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productImage, setProductImage] = useState(null);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productType, setProductType] = useState('');



  const fetchProducts = async () => {
    try {
      //@ts-ignore
      const response = await getProducts();
      const sanitizedProducts = response.map((product: any) => ({
        ...product,
        name: DOMPurify.sanitize(product.name),
        desc: DOMPurify.sanitize(product.desc),
      }));

      console.log("sanitizedProducts", sanitizedProducts);

      setProducts(sanitizedProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);


  const dataFiltered: UserProps[] = applyFilter({
    inputData: products,
    comparator: getComparator(table.order, table.orderBy),
    filterName,
  });

  const handleAddOrUpdateProduct = async () => {
    if (productName && productDescription && productType && productImage) {
      try {
        const productData = {
          name: productName,
          desc: productDescription,
          image: productImage ? await readFileAsBase64(productImage) : null,
          //@ts-ignore
          imageType: productImage ? productImage.type : null,
          type: productType, 
        };

        //   console.log("addUpdateProductData",productData);

        if (editingProductId) {
          // Update existing product
          await commonPostMethodForCrudOperation({ ...productData, updateProductById: editingProductId });
          toast.success('Product updated successfully');
        } else {
          // Create new product
          await commonPostMethodForCrudOperation(productData);
          toast.success('Product added successfully');
        }
        fetchProducts();
        handleCloseModal();
      } catch (err) {
        console.log("Error", err);
      } finally {
        // handleCloseModal();
      }
    } else {
      toast.error('All fields are mandatory.');
    }
  };

  const handleEditProduct = (product: any) => {
    // debugger
    setEditingProductId(product.product_id);
    setProductName(product.name);
    setProductDescription(product.desc);
    setProductType(product.type);
    // setProductImage(product.image); // Adjust as needed
    setModalOpen(true);
  };

  const handleDeleteProducts = async () => {

    console.log("table.selected", table.selected);

    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You won't be able to revert this!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        await Promise.all(table.selected.map(async id => {
          await commonPostMethodForCrudOperation({ deleteProductById: id });
        }));
        toast.success('Selected products deleted successfully');
        fetchProducts();
      } catch (error) {
        console.error('Error deleting products:', error);
      } finally {
        table.onResetPage();
      }
    }


  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingProductId(null);
    setProductName('');
    setProductDescription('');
    setProductImage(null);
    setProductType('');  
  };




  const notFound = !dataFiltered.length && !!filterName;

  //  console.log("editingProductId",editingProductId);

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={5}>
        <Typography variant="h4" flexGrow={1}>Products</Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => {
            setModalOpen(true);
            setEditingProductId(null); // Reset for adding
          }}
        >
          Add Product
        </Button>
        {table.selected.length > 0 && <Button
          variant="outlined"
          startIcon={<DeleteIcon />}
          color="error"
          onClick={handleDeleteProducts}
          //  disabled={!table.selected.length}
          sx={{ ml: 2 }}
        >
          Delete Selected
        </Button>}
      </Box>

      <Card>
        <UserTableToolbar
          numSelected={table.selected.length}
          filterName={filterName}
          onFilterName={(event: React.ChangeEvent<HTMLInputElement>) => {
            setFilterName(event.target.value);
            table.onResetPage();
          }}
        />

        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <UserTableHead
                order={table.order}
                orderBy={table.orderBy}
                rowCount={products.length}
                numSelected={table.selected.length}
                onSort={table.onSort}
                onSelectAllRows={(checked) =>
                  table.onSelectAllRows(checked, products.map((product) => product.product_id))
                }
                headLabel={[
                  { id: 'name', label: 'Name' },
                  { id: 'desc', label: 'Description' },
                  { id: 'image', label: 'Have Image?' },
                  { id: '', label: '', },
                ]}
              />
              <TableBody>
                {dataFiltered
                  .slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage)
                  .map((row) => (
                    <UserTableRow
                      key={row.product_id}
                      row={row}
                      selected={table.selected.includes(row.product_id)}
                      onSelectRow={() => table.onSelectRow(row.product_id)}
                      onEdit={() => handleEditProduct(row)}
                    />
                  ))}
                <TableEmptyRows height={68} emptyRows={emptyRows(table.page, table.rowsPerPage, products.length)} />
                {notFound && <TableNoData searchQuery={filterName} />}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          component="div"
          page={table.page}
          count={products.length}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={table.onChangeRowsPerPage}
        />
      </Card>

      {/* Modal for Adding/Editing Product */}
      <Dialog open={modalOpen} onClose={handleCloseModal} fullWidth maxWidth="sm">
        <DialogTitle>{editingProductId ? 'Edit Product' : 'Add Product'}</DialogTitle>
        <DialogContent>
          <Box component="form" noValidate autoComplete="off">
            <Typography variant="h6">Product Name</Typography>
            <ReactQuill
              theme="snow"
              value={productName}
              onChange={setProductName}
              modules={modules}
              style={{ marginBottom: '16px', marginTop: '5px' }}
            />
            <Typography variant="h6">Product Description</Typography>
            <ReactQuill
              theme="snow"
              value={productDescription}
              onChange={setProductDescription}
              modules={modules}
              style={{ marginBottom: '16px', marginTop: '5px' }}
            />
             <Typography variant="h6">Product Type</Typography>
            <Select
              fullWidth
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              variant="outlined"
              sx={{ mb: 2, marginTop: '5px' }}
              placeholder='Choose'
            >
              <MenuItem value="Stringing Tools">Stringing Tools</MenuItem>
              <MenuItem value="Erection Tools">Erection Tools</MenuItem>
              <MenuItem value="OPGW Tools">OPGW Tools</MenuItem>
              <MenuItem value="Railway Construction">Railway Construction</MenuItem>
            </Select>
            <Typography variant="h6">Product Image</Typography>
            <TextField
              type="file"
              fullWidth
              variant="outlined"

              onChange={(e: any) => {
                const file = e.target.files[0]; 
                if (file) {
                  // Validating file type
                  const validTypes = [
                    'image/jpeg',  // JPEG
                    'image/png',   // PNG
                    'image/gif',   // GIF
                    'image/webp',  // WEBP
                    'image/svg+xml', // SVG
                    'image/bmp',   // BMP
                    'image/tiff'   // TIFF
                  ];
                  if (!validTypes.includes(file.type)) {
                    toast.error('Please upload a valid image file (JPEG, PNG, GIF, WEBP, SVG, BMP, TIFF).');
                    return;
                  }
                  // Validating file size (2MB = 1024 * 1024 bytes)
                  const maxSize = 2 * 1024 * 1024; // 1MB
                  if (file.size > maxSize) {
                    toast.error('File size should not exceed 1MB.');
                    return;
                  }
                  setProductImage(file);
                }
              }}

              sx={{ mb: 2, marginTop: '5px' }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">Cancel</Button>
          <Button onClick={handleAddOrUpdateProduct} color="primary">
            {editingProductId ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

export function useTable() {
  const [page, setPage] = useState(0);
  const [orderBy, setOrderBy] = useState('name');
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selected, setSelected] = useState<string[]>([]);
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');

  const onSort = useCallback((id: string) => {
    const isAsc = orderBy === id && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(id);
  }, [orderBy, order]);

  const onSelectRow = useCallback((id: string) => {
    setSelected((prevSelected) =>
      prevSelected.includes(id) ? prevSelected.filter((item) => item !== id) : [...prevSelected, id]
    );
  }, []);

  const onSelectAllRows = useCallback((checked: boolean, ids: string[]) => {
    setSelected(checked ? ids : []);
  }, []);

  const onResetPage = useCallback(() => {
    setPage(0);
    setSelected([]);
  }, []);

  const onChangePage = useCallback((event: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const onChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  return {
    page,
    order,
    orderBy,
    rowsPerPage,
    selected,
    onSort,
    onSelectRow,
    onSelectAllRows,
    onResetPage,
    onChangePage,
    onChangeRowsPerPage,
  };
}
