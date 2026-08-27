import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
import EntertainmentProductList from "../components/EntertainmentProductList";
import { useEffect, useState } from "react";
import { getProductsEntertainment } from "../../Webhooks/VendorPanelAPI/products";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { Link } from "react-router-dom";
import PreLoader from "../../UserPanel/shared/PreLoader";

function ProductList() {
  const vendorCategory = "Entertainment"; 
  const [data, setData] = useState([]);
  const [page ,setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState("");
  const [filterBy , setFilterBy] = useState("");
  const [limit , setLimit] = useState(10);
  const [loading , setLoading] = useState(false);

 
  useEffect(() => {
    setLoading(true);
    getProductsEntertainment(page , filterBy, limit)
      .then((response) => {
        setData(response.data.data);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
        setLoading(false);
      })
      .catch((error) => {
        setError(true);
        setLoading(false);
        setErrorMessage(error.message);
        setData([]);
      });
  }, []);
  
  const PaginationhandleChange = (event, value) => {
    setPage(value);
    setLoading(true);
    getProductsEntertainment(value , filterBy, limit)
      .then((response) => {
        setData(response.data.data);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
        setLoading(false);
      })
      .catch((error) => {
        setError(true);
        setLoading(false);
        setErrorMessage(error.message);
        setData([]);
      });
  };
  

  const handleChangeByFilter = (e) => {
    setFilterBy(e.target.value);
    setPage(1);
    setLoading(true);
    getProductsEntertainment(1 , e.target.value , limit)
      .then((response) => {
        setData(response.data.data);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
        setLoading(false);
      })
      .catch((error) => {
        setError(true);
        setLoading(false);
        setErrorMessage(error.message);
        setData([]);
      });
  };

  



  return (
    <div className="flex">      
      <div className="bg-background w-full relative">
        <SideBar />
        <Header />

        <div>
          {loading && (
          <div className="fixed inset-0 flex items-center justify-center  z-50">
            <PreLoader />
          </div>
        )}
        <Container >
          {
            error && (
              <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
                <Alert onClose={() => setError(false)} severity="error" sx={{ width: '100%' }}>
                  {ErrorMessage}
                </Alert>
              </Snackbar>
            )
          }

          
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold">Product List</h2>
              <p className="text-sm font-light text-[#4f5d77] my-3">
                Category : {vendorCategory}
              </p>
            </div>
            <div className="flex gap-4">

              <Link to={`/vendor/add-${vendorCategory.toLowerCase()}`} className="text-[#425A8B] px-4 py-2 rounded border-[#425A8B] border">
                Create New
              </Link>
            </div>
          </div>

          <div className="flex gap-4 items-end border-b pb-4 !w-1/2 ">
            <button
              name="drafts"
              id="drafts"
              className="form-control"
            >
              Drafts
            </button>
            <select
            name="status"
            id="status-filter"
            className="form-control"
            value={filterBy}
            onChange={handleChangeByFilter}
            >
            <option value="">Show All</option>
            <option value="Active">Active</option>
            <option value="Disabled">Disabled</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
            </select>
          </div>


          <div className={`${loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"}`}>
            {
              vendorCategory === "Entertainment" && (
                <EntertainmentProductList data={data}  vendorCategory={vendorCategory} />
              )
            }
          </div>
         

          <Stack spacing={2} className="mt-5 items-center">
            <Pagination count={totalPages} variant="outlined" onChange={PaginationhandleChange}/>
          </Stack>
        </Container>
      </div>
    </div>
    </div>
  );
}

export default ProductList;
