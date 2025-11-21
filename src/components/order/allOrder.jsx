import React, { useEffect } from "react";
import moment from "moment";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import PriceConverterByCountry from "../../utils/priceConverterByCountry/priceConverterByCountry";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import NativeSelect from "@mui/material/NativeSelect";
import Pagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";
import SearchIcon from "@mui/icons-material/Search";

import { useWindowSize } from "../../utils/windowSize/useWindowSize";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getAllOrders } from "../../APIRequest/orderApi";
import { Avatar, Badge } from "@mui/material";

import { setList, setTotal } from "../../redux/features/orders/ordersSlice";
import store from "../../redux/store";

const columns = [
  { id: "Name", label: "Name", minWidth: 250, align: "center" },
  { id: "Status", label: "Status", minWidth: 100 },
  { id: "TxnID", label: "TxnID", minWidth: 150 },
  { id: "Products", label: "Products", minWidth: 320 },
  { id: "Price", label: "Price", minWidth: 150, align: "right" },
  { id: "Actions", label: "Actions", minWidth: 65, align: "right" },
];

const ListCategory = () => {
  const mode = useSelector((state) => state.settings.mode);
  const list = useSelector((state) => state.orderList.list);
  const total = useSelector((state) => state.orderList.total);
  const [pageNo, setPageNo] = React.useState(1);
  const [perPage, setPerPage] = React.useState(20);
  const [searchKeyword, setSearchKeyword] = React.useState("0");
  const [searchTermValue, setSearchTermValue] = React.useState("0");

  const handleChangePage = (e, newPage) => {
    setPageNo(newPage);
  };

  const handleChangePerPage = (e) => {
    setPerPage(+e.target.value);
    // setPageNo(1);
  };

  const searchTerm = (e) => {
    if (e.target.value.length === 0) {
      setSearchKeyword("0");
    } else {
      setSearchTermValue(e.target.value);
    }
  };

  const handleSearch = () => {
    setPageNo(1);
    setPerPage(20);
    setSearchKeyword(searchTermValue);
  };

  const TextSearch = (e) => {
    let rows = document.querySelectorAll("tbody tr");
    rows.forEach((row) => {
      row.style.display = row.innerText
        .toLowerCase()
        .includes(e.target.value.toLowerCase())
        ? ""
        : "none";
    });
  };

  useEffect(() => {
    getAllOrders(pageNo, perPage, searchKeyword);
    return () => {
      store.dispatch(setList([]));
      store.dispatch(setTotal(0));
    };
  }, [pageNo, perPage, searchKeyword]);

  return (
    <Paper
      sx={{
        width: useWindowSize().width <= 600 ? "87vw" : "100%",
        overflowX: "auto",
        py: 1,
        px: 3,
      }}
    >
      <Box sx={{ display: useWindowSize().width <= 992 ? "" : "none" }}>
        <Typography
          sx={{ pt: 2 }}
          variant={useWindowSize().width < 600 ? "h6" : "h4"}
        >
          Orders
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 1,
        }}
      >
        <Box sx={{ display: useWindowSize().width <= 992 ? "none" : "" }}>
          <Typography
            sx={{ pt: 2 }}
            variant={useWindowSize().width < 600 ? "h6" : "h4"}
          >
            Orders
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Paper
            sx={{
              my: 3,
              border: "1px solid #c3c3c3",
              height: useWindowSize().width <= 600 ? 35 : 46,
              display: "flex",
              alignItems: "center",
              justifyContent: "end",
              width: useWindowSize().width <= 500 ? 100 : 200,
              boxShadow: "inherit",
            }}
          >
            <InputBase
              onChange={TextSearch}
              sx={{ ml: 1, flex: 1 }}
              placeholder="Text Search"
              inputProps={{ "aria-label": "search google maps" }}
            />
          </Paper>
          <Paper
            sx={{
              my: 3,
              justifyContent: "end",
              border: "1px solid #c3c3c3",
              height: useWindowSize().width <= 600 ? 35 : "",
              display: "flex",
              alignItems: "center",
              width: useWindowSize().width <= 500 ? 150 : 250,
              boxShadow: "inherit",
            }}
          >
            <InputBase
              onChange={searchTerm}
              sx={{ ml: 1, flex: 1 }}
              placeholder="Deep Search"
              inputProps={{ "aria-label": "search google maps" }}
            />
            <IconButton
              type="button"
              onClick={handleSearch}
              sx={{ p: "10px" }}
              aria-label="search"
            >
              <SearchIcon />
            </IconButton>
          </Paper>
        </Box>
      </Box>

      <TableContainer
        sx={{
          maxHeight: 420,
        }}
      >
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {list.map((row, index) => {
              return (
                <TableRow hover role="checkbox" tabIndex={-1} key={row._id}>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "5px",
                      }}
                    >
                      <div>
                        <Avatar
                          src={
                            row?.userDetails[0]?.photo?.length > 0
                              ? row?.userDetails[0]?.photo[0]?.secure_url
                              : null
                          }
                        />
                      </div>
                      <div>
                        {row?.userDetails[0]?.firstName +
                          " " +
                          row?.userDetails[0]?.lastName}{" "}
                        <br />
                        <span style={{ fontSize: "12px", color: "#414A4C" }}>
                          {moment(row?.createdAt).fromNow()}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    <div
                      style={{
                        background: `${
                          row?.orderStatus == "Failed"
                            ? "#8b0000"
                            : row?.orderStatus == "Cancelled"
                            ? "#d3d3d3"
                            : row?.orderStatus == "Not Processed"
                            ? "#001"
                            : row?.orderStatus == "Processing"
                            ? "#FFA500"
                            : row?.orderStatus == "Shipping"
                            ? "#ADD8E6"
                            : row?.orderStatus == "Delivered"
                            ? "green"
                            : row?.orderStatus == "Returned"
                            ? "#f0f0f1"
                            : ""
                        }`,
                        textAlign: "center",
                        padding: "2px",
                        borderRadius: "5px",
                        color: "#fff",
                      }}
                    >
                      <p style={{ fontSize: "13px" }}> {row?.orderStatus}</p>
                    </div>
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.tran_id}
                  </TableCell>

                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    <div>
                      {row?.allProducts
                        .filter((allProduct, index) =>
                          row?.productsDetails?.some(
                            (productDetail) =>
                              allProduct.productId === productDetail._id
                          )
                        )
                        .map((filterProduct, index) => {
                          const matchingProductDetail =
                            row?.productsDetails?.find(
                              (productDetail) =>
                                filterProduct.productId === productDetail._id
                            );
                          return (
                            <p key={index}>
                              {matchingProductDetail?.name}
                              <span style={{ marginLeft: "15px" }}>
                                <Badge
                                  color="warning"
                                  badgeContent={
                                    filterProduct?.customerChoiceProductQuantity
                                  }
                                ></Badge>
                              </span>
                            </p>
                          );
                        })}
                    </div>
                  </TableCell>

                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="right"
                  >
                    <PriceConverterByCountry price={row?.grandTotal} />
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{ borderBottom: "1px solid #ccc" }}
                  >
                    <Link to={`/order/details-and-update-order?id=${row._id}`}>
                      <BorderColorIcon
                        sx={{
                          cursor: "pointer",
                          color: mode === "dark" ? "#512DA8" : "#fff",
                        }}
                      />
                    </Link>{" "}
                    {/* <DeleteIcon
                      onClick={() => deleteCategory(row._id)}
                      sx={{
                        cursor: "pointer",
                        color: mode === "dark" ? "#512DA8" : "#fff",
                      }}
                      color="secondary"
                    /> */}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        sx={{
          display: useWindowSize().width <= 600 ? "block" : "flex",
          justifyContent: "flex-end",
          py: 4,
        }}
      >
        {/* per Page setub */}
        <Box
          sx={{
            minWidth: 160,
            pr: 3,
            pb: useWindowSize().width <= 600 ? 4 : "",
          }}
        >
          <FormControl>
            <NativeSelect defaultValue={20} onChange={handleChangePerPage}>
              <option value={20}>20 Per Page</option>
              <option value={50}>50 Per Page</option>
              <option value={100}>100 Per Page</option>
            </NativeSelect>
          </FormControl>
        </Box>
        {/* pagination */}
        <Pagination
          count={Math.ceil(total / perPage)}
          onChange={handleChangePage}
          variant="outlined"
          sx={{ color: "#512DA8" }}
        />
      </Box>
    </Paper>
  );
};

export default ListCategory;
