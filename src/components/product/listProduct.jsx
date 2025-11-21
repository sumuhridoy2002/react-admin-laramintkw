import React, { useEffect } from "react";
// import parse from "html-react-parser";
import moment from "moment";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import NativeSelect from "@mui/material/NativeSelect";
import Pagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";
import SearchIcon from "@mui/icons-material/Search";
import {
  deleteItem,
  warningItemWithConfirmBtn,
} from "../../utils/notificationAlert/swalAlert";
import { deleteListItem } from "../../redux/features/product/productSlice";
import store from "../../redux/store";
import PriceConverterByCountry from "../../utils/priceConverterByCountry/priceConverterByCountry";
import { useWindowSize } from "../../utils/windowSize/useWindowSize";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import exportFromJSON from "export-from-json";
import {
  deleteProductRequest,
  listProductRequest,
} from "../../APIRequest/productApi";
import Chip from "@mui/material/Chip";
import { Button, Checkbox, InputLabel, MenuItem, Select } from "@mui/material";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";
import { listCategoryRequest } from "../../APIRequest/categoryApi";
import { listBrandRequest } from "../../APIRequest/brandApi";
import {
  updateProductEachAndDefferentB1G1OrB2G1MultipleProductsRequest,
  updateProductEachB1G1OrB2G1MultipleProductsRequest,
} from "../../APIRequest/setOffersApi";

const columns = [
  { id: "#no", label: "#No", minWidth: 2, align: "center" },
  {
    id: "actions",
    label: "Actions",
    minWidth: 100,
    align: "center",
  },
  { id: "img", label: "Image", minWidth: 10, align: "center" },
  { id: "name", label: "Name", minWidth: 200 },
  { id: "sold", label: "Sold", minWidth: 2 },
  { id: "price", label: "Price", minWidth: 140 },
  { id: "discount", label: "Discount", minWidth: 2 },
  { id: "final-price", label: "Final price", minWidth: 140 },
  { id: "save-amount", label: "Save Amount", minWidth: 120 },
  { id: "quantity", label: "Quantity", minWidth: 2 },
  { id: "category", label: "Categories", minWidth: 140 },
  { id: "sub-category", label: "Sub-categories", minWidth: 140 },
  { id: "Sub sub-category", label: "Sub Sub-categories", minWidth: 200 },
  { id: "brand", label: "Brands", minWidth: 2 },

  {
    id: "createdAt",
    label: "Created Date",
    minWidth: 150,
    align: "inherit",
  },
];

const ListProduct = () => {
  const mode = useSelector((state) => state.settings.mode);
  const list = useSelector((state) => state.productList.list);
  const total = useSelector((state) => state.productList.total);
  const [categoryList, setCategoryList] = React.useState([]);
  const [brandList, setBrandList] = React.useState([]);
  const [selectedBrand, setSelectedBrand] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("");
  const [multipleSelectedProduct, setMultipleSelectedProduct] = React.useState(
    []
  );

  const [pageNo, setPageNo] = React.useState(1);
  const [perPage, setPerPage] = React.useState(20);
  const [searchKeyword, setSearchKeyword] = React.useState("0");
  const [searchTermValue, setSearchTermValue] = React.useState("0");

  const [filterProducts, setFilterProducts] = React.useState("");

  // each product b1g1 and b2g1 start and stop handle
  const handleStopEachProductB1G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isEachProductB1G1: false,
        isEachProductB2G1: false,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachB1G1OrB2G1MultipleProductsRequest(data);
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };
  const handleStartEachProductB1G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isEachProductB1G1: true,
        isEachProductB2G1: false,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachB1G1OrB2G1MultipleProductsRequest(data);
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };
  const handleStopEachProductB2G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isEachProductB1G1: false,
        isEachProductB2G1: false,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachB1G1OrB2G1MultipleProductsRequest(data);
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };
  const handleStartEachProductB2G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isEachProductB1G1: false,
        isEachProductB2G1: true,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachB1G1OrB2G1MultipleProductsRequest(data);
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };

  // each/separate product b1g1 and b2g1 start and stop handle
  const handleStopEachAndDifferentProductB1G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isCategoryBrandB1G1: false,
        isCategoryBrandB2G1: false,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachAndDefferentB1G1OrB2G1MultipleProductsRequest(
            data
          );
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };
  const handleStartEachAndDifferentProductB1G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isCategoryBrandB1G1: true,
        isCategoryBrandB2G1: false,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachAndDefferentB1G1OrB2G1MultipleProductsRequest(
            data
          );
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };
  const handleStopEachAndDifferentProductB2G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isCategoryBrandB1G1: false,
        isCategoryBrandB2G1: false,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachAndDefferentB1G1OrB2G1MultipleProductsRequest(
            data
          );
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };
  const handleStartEachAndDifferentProductB2G1Offers = async () => {
    if (multipleSelectedProduct?.length === 0) {
      errorToast("Please select product");
    } else {
      let data = {
        idsToUpdate: multipleSelectedProduct,
        isCategoryBrandB1G1: false,
        isCategoryBrandB2G1: true,
      };
      let result = await warningItemWithConfirmBtn();
      if (result.isConfirmed) {
        let deleteResult =
          await updateProductEachAndDefferentB1G1OrB2G1MultipleProductsRequest(
            data
          );
        if (deleteResult) {
          window.location.reload();
        }
      }
    }
  };

  const handleMultipleSelectedProduct = (event, productId) => {
    if (event.target.checked) {
      console.log("event.target.checked", productId);

      setMultipleSelectedProduct([...multipleSelectedProduct, productId]);
    } else {
      setMultipleSelectedProduct(
        multipleSelectedProduct.filter((item) => item !== productId)
      );
    }
  };

  const handleChangePage = (e, newPage) => {
    setPageNo(newPage);
  };

  const handleChangePerPage = (e) => {
    setPerPage(+e.target.value);
    setPageNo(1);
  };
  const handleChangeFilterProducts = (e) => {
    if (e.target.value === "inStock") {
      setFilterProducts(`inStock=true`);
      setPageNo(1);
    } else if (e.target.value === "outOfStock") {
      setFilterProducts(`inStock=false`);
      setPageNo(1);
    } else if (e.target.value === "lowestProductUnder5") {
      setFilterProducts(`lowestQuantity=under5`);
      setPageNo(1);
    } else if (e.target.value === "lowestProductUnder10") {
      setFilterProducts(`lowestQuantity=under10`);
      setPageNo(1);
    } else if (e.target.value === "eachProductB1G1") {
      setFilterProducts(`each_product_b1g1=true`);
      setPageNo(1);
    } else if (e.target.value === "eachProductB2G1") {
      setFilterProducts(`each_product_b2g1=true`);
      setPageNo(1);
    } else if (e.target.value === "brandCategoryProductB1G1") {
      setFilterProducts(`brand_or_category_b1g1=true`);
      setPageNo(1);
    } else if (e.target.value === "brandCategoryProductB2G1 ") {
      setFilterProducts(`brand_or_category_b2g1=true`);
      setPageNo(1);
    } else {
      setFilterProducts("");
    }
  };

  const handleChangeFilterProductsByBrands = (e) => {
    if (!e.target.value) {
      setSelectedBrand("");
    } else {
      setSelectedBrand(`brand=${e.target.value}`);
      setPageNo(1);
    }
  };
  const handleChangeFilterProductsByCategories = (e) => {
    if (!e.target.value) {
      setSelectedCategory("");
    } else {
      setSelectedCategory(`category=${e.target.value}`);
      setPageNo(1);
    }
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
    setPerPage(5);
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

  const deleteProduct = async (id) => {
    let result = await deleteItem();
    if (result.isConfirmed) {
      let deleteResult = await deleteProductRequest(id);
      if (deleteResult) {
        store.dispatch(deleteListItem(id));
      }
    }
  };

  let downloadJsonFile = () => {
    const data = [];
    list.map((item) => {
      let listItem = {
        Product_name: item?.name,
        Description: item?.description,
        features: item?.features,
        ingredients: item?.ingredients,
        Sold: item?.sold,
        Price: item?.price,
        Category: item?.category?.[0]?.name,
        Sub_category: item?.subCategory?.[0]?.name,
        Sub_Sub_category: item?.subsubcategories?.[0]?.name,
        Brand: item?.brand?.[0]?.name,
        Quantity: item?.quantity,
        Weight: item?.weight,
        Size: item?.size?.map((i) => i),
        Color: item?.color,
        Discount: item?.discount,
        Final_price: item?.finalPrice,
        Save_amount: item?.saveAmount,
        Date: moment(item["createdAt"]).format("MMMM Do YYYY"),
      };
      data.push(listItem);
    });
    const fileName = "download";
    const exportType = exportFromJSON.types.json;

    exportFromJSON({ data, fileName, exportType });
  };

  // filter by Brands
  useEffect(() => {
    listProductRequest(pageNo, perPage, searchKeyword, selectedBrand);
  }, [selectedBrand]);
  // filter by categories
  useEffect(() => {
    listProductRequest(pageNo, perPage, searchKeyword, selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    listProductRequest(pageNo, perPage, searchKeyword, filterProducts);
  }, [pageNo, perPage, searchKeyword, filterProducts]);

  useEffect(() => {
    (async () => {
      const listBrandData = await listBrandRequest("1", "1000", "0");
      setBrandList(listBrandData?.[0]?.rows);
      const listCategoryData = await listCategoryRequest("1", "1000", "0");
      setCategoryList(listCategoryData?.rows);
    })();
  }, []);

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
        <Box>
          <Typography
            sx={{ py: 2 }}
            variant={useWindowSize().width < 600 ? "h6" : "h5"}
          >
            Products
            {multipleSelectedProduct.length > 0 &&
              "(" + multipleSelectedProduct.length + ")"}
          </Typography>

          <Box sx={{ width: 170 }} size="small">
            <FormControl fullWidth>
              <InputLabel
                id="In-Stock-Products"
                sx={{ position: "absolute", top: -4 }}
              >
                Filter Products
              </InputLabel>
              <Select
                sx={{
                  height: useWindowSize().width <= 600 ? 35 : 46,
                }}
                labelId="In-Stock-Products"
                id="In-Stock-Products"
                value={filterProducts.split("=")[1]}
                label="Filter Products"
                onChange={handleChangeFilterProducts}
              >
                <MenuItem value={"inStock"}>In Stock</MenuItem>
                <MenuItem value={"outOfStock"}>Out of Stock</MenuItem>
                <MenuItem value={"eachProductB1G1"}>Each Product B1G1</MenuItem>
                <MenuItem value={"eachProductB2G1"}>Each Product B2G1</MenuItem>
                <MenuItem value={"brandCategoryProductB1G1"}>
                  Brand/Category Product B1G1
                </MenuItem>
                <MenuItem value={"brandCategoryProductB2G1"}>
                  Brand/Category Product B2G1
                </MenuItem>
                <MenuItem value={"lowestProductUnder5"}>
                  Lowest Products {"<="} 5{" "}
                </MenuItem>
                <MenuItem value={"lowestProductUnder10"}>
                  Lowest Products {"<="} 10{" "}
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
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
            variant={useWindowSize().width < 600 ? "h6" : "h5"}
          >
            Products
            {multipleSelectedProduct.length > 0 &&
              "(" + multipleSelectedProduct.length + ")"}
          </Typography>
          <button onClick={() => downloadJsonFile()}>Download</button>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 2,
          }}
        >
          <p
            style={{
              fontSize: "12px",
              paddingLeft: "4px",
              whiteSpace: "nowrap",
            }}
          >
            {" "}
            Each Products
          </p>
          <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
            <Button size="small" onClick={handleStopEachProductB1G1Offers}>
              Stop B1G1
            </Button>
          </Box>
          <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
            <Button onClick={handleStartEachProductB1G1Offers} size="small">
              Start B1G1
            </Button>
          </Box>
          <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
            <Button onClick={handleStopEachProductB2G1Offers} size="small">
              Stop B2G1
            </Button>
          </Box>
          <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
            <Button onClick={handleStartEachProductB2G1Offers} size="small">
              Start B2G1
            </Button>
          </Box>

          <Box
            sx={{
              width: 170,
              display: useWindowSize().width <= 992 ? "none" : "block",
            }}
            size="small"
          >
            <FormControl fullWidth>
              <InputLabel
                id="In-Stock-Products"
                sx={{ position: "absolute", top: -4 }}
              >
                Filter Products
              </InputLabel>
              <Select
                sx={{
                  height: useWindowSize().width <= 600 ? 35 : 46,
                }}
                labelId="In-Stock-Products"
                id="In-Stock-Products"
                value={filterProducts.split("=")[1]}
                label="Filter Products"
                onChange={handleChangeFilterProducts}
              >
                <MenuItem value={"inStock"}>In Stock</MenuItem>
                <MenuItem value={"outOfStock"}>Out of Stock</MenuItem>
                <MenuItem value={"eachProductB1G1"}>Each Product B1G1</MenuItem>
                <MenuItem value={"eachProductB2G1"}>Each Product B2G1</MenuItem>
                <MenuItem value={"brandCategoryProductB1G1"}>
                  Brand/Category Product B1G1
                </MenuItem>
                <MenuItem value={"brandCategoryProductB2G1"}>
                  Brand/Category Product B2G1
                </MenuItem>
                <MenuItem value={"lowestProductUnder5"}>
                  Lowest Products {"<="} 5{" "}
                </MenuItem>
                <MenuItem value={"lowestProductUnder10"}>
                  Lowest Products {"<="} 10{" "}
                </MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Paper
            sx={{
              my: 2,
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

      {/* brand/category product */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 2,
          pb: 2,
        }}
      >
        <p style={{ fontSize: "12px" }}> Each/Separate Products</p>
        <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
          <Button
            size="small"
            onClick={handleStopEachAndDifferentProductB1G1Offers}
          >
            Stop B1G1
          </Button>
        </Box>
        <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
          <Button
            onClick={handleStartEachAndDifferentProductB1G1Offers}
            size="small"
          >
            Start B1G1
          </Button>
        </Box>
        <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
          <Button
            onClick={handleStopEachAndDifferentProductB2G1Offers}
            size="small"
          >
            Stop B2G1
          </Button>
        </Box>
        <Box style={{ border: "1px solid green", borderRadius: "5px" }}>
          <Button
            onClick={handleStartEachAndDifferentProductB2G1Offers}
            size="small"
          >
            Start B2G1
          </Button>
        </Box>
        <Box
          sx={{
            width: 180,
          }}
          size="small"
        >
          <FormControl fullWidth>
            <InputLabel id="brandList" sx={{ position: "absolute", top: -4 }}>
              Filter By Brands
            </InputLabel>
            <Select
              sx={{
                height: useWindowSize().width <= 600 ? 35 : 46,
              }}
              labelId="brandList"
              id="brandList"
              value={selectedBrand?.split("=")[1]}
              label="Filter By Brand"
              onChange={handleChangeFilterProductsByBrands}
            >
              {brandList?.map((brand, index) => (
                <MenuItem key={index} value={brand?.name}>
                  {brand?.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        <Box
          sx={{
            width: 180,
            display: useWindowSize().width <= 992 ? "none" : "block",
          }}
          size="small"
        >
          <FormControl fullWidth>
            <InputLabel
              id="categoryList"
              sx={{ position: "absolute", top: -4 }}
            >
              Filter By Category
            </InputLabel>
            <Select
              sx={{
                height: useWindowSize().width <= 600 ? 35 : 46,
              }}
              labelId="categoryList"
              id="categoryList"
              value={selectedCategory?.split("=")[1]}
              label="Filter By Brand"
              onChange={handleChangeFilterProductsByCategories}
            >
              {categoryList?.map((category, index) => (
                <MenuItem key={index} value={category?.name}>
                  {category?.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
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
                    align="center"
                  >
                    {index + 1}
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ borderBottom: "1px solid #ccc" }}
                  >
                    <Box
                      sx={{ display: "flex", justifyContent: "center", gap: 0 }}
                    >
                      <Checkbox
                        sx={{ mr: 1 }}
                        color="primary"
                        onChange={(event) =>
                          handleMultipleSelectedProduct(event, row._id)
                        }
                        checked={multipleSelectedProduct.includes(row._id)}
                        value={row._id}
                        size="small"
                      />
                      <Link to={`/products/add-products?id=${row._id}`}>
                        <BorderColorIcon
                          sx={{
                            cursor: "pointer",
                            color: mode === "dark" ? "#512DA8" : "#fff",
                          }}
                        />
                      </Link>{" "}
                      <DeleteIcon
                        onClick={() => deleteProduct(row._id)}
                        sx={{
                          cursor: "pointer",
                          color: mode === "dark" ? "#512DA8" : "#fff",
                        }}
                        color="secondary"
                      />
                    </Box>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ borderBottom: "1px solid #ccc" }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      {row?.img?.slice(0, 10).map((item, index) => (
                        <img
                          key={index}
                          style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "50%",
                          }}
                          src={item?.secure_url}
                          alt=""
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.name?.length > 20
                      ? row?.name.substr(0, 20) + "..."
                      : row?.name}
                  </TableCell>

                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.sold}
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    <PriceConverterByCountry price={row?.price} />
                  </TableCell>

                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.discount}
                  </TableCell>

                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    <PriceConverterByCountry price={row?.finalPrice} />
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    <PriceConverterByCountry price={row?.saveAmount} />
                  </TableCell>

                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.quantity}
                  </TableCell>

                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.category?.[0]?.name}
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.subCategory?.[0]?.name}
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.subsubcategories?.[0]?.name}
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {row?.brands?.[0]?.name}
                  </TableCell>
                  <TableCell
                    sx={{ borderBottom: "1px solid #ccc" }}
                    align="inherit"
                  >
                    {moment(row.createdAt).format("DD MMM YYYY")}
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

export default ListProduct;
