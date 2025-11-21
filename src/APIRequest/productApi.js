import axiosInstance from "../utils/axios/axios";
import axios from "axios";
import baseUrl from "../utils/baseUrl/baseUrl";
import {
  successToast,
  errorToast,
} from "../utils/notificationAlert/notificationAlert";
import store from "../redux/store";
import {
  hideLoader,
  showLoader,
} from "../redux/features/settings/setttingsSlice";
import { getToken } from "../utils/sessionHelper/sessionHelper";

import {
  setList,
  setTotal,
  setDetails,
  setDropdownBrandList,
  setDropdownCategoryList,
  setDropdownSubCategoryList,
  setDropdownSubSubCategoryList,
  setFormValue,
} from "../redux/features/product/productSlice";

const AxiosHeader = {
  withCredentials: true,
  headers: { token: getToken(), "Content-Type": "multipart/form-data" },
};

export let createProductRequest = async (formData) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/create-product";
    let res = await axios.post(URL, formData, AxiosHeader);
    store.dispatch(hideLoader());
    if (res.data.status === "success" && res.data.fileResult.length > 0) {
      successToast("Product create success");
      return true;
    } else if (res.data.data.keyPattern.slug === 1) {
      errorToast(`"${formData.get("name")}" already exits`);
      return false;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};
export let listProductRequest = async (
  pageNo,
  perPage,
  searchKeyword,
  filterProducts
) => {
  try {
    store.dispatch(showLoader());
    let URL = `/list-product-global?pageNo=${pageNo}&perPage=${perPage}&searchKeyword=${searchKeyword}&${filterProducts}`;

    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res?.data?.status === "success") {
      if (res.data.data[0]?.rows?.length > 0) {
        store.dispatch(setList(res.data.data[0]?.rows));
        store.dispatch(setTotal(res.data?.data[0]?.total[0].count));
        return true;
      } else {
        errorToast("Data not found!");
        store.dispatch(setList([]));
        store.dispatch(setTotal([]));
        return false;
      }
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};
export let deleteProductRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/delete-product/${id}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data.data.deletedCount === 1) {
      successToast("Product delete success");
      return true;
    } else if (res.data.status === "associate") {
      errorToast(res.data.data);
      return false;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};
export let detailsProductRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/product-details/${id}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      if (res?.data?.data?.length > 0) {
        let formValue = res.data.data[0];

        store.dispatch(setDetails(res.data.data));
        store.dispatch(
          setFormValue({ Name: "productName", Value: formValue?.name })
        );
        store.dispatch(
          setFormValue({ Name: "remark", Value: formValue?.remark })
        );

        store.dispatch(
          setFormValue({
            Name: "description",
            Value: formValue?.description,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "features",
            Value: formValue?.features,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "ingredients",
            Value: formValue?.ingredients,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "category",
            Value: formValue?.categoryId,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "subCategory",
            Value: formValue?.subCategoryId,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "subSubCategory",
            Value: formValue?.subSubCategoryId,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "brand",
            Value: formValue?.brandId,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "weight",
            Value: formValue?.weight,
          })
        );

        store.dispatch(
          setFormValue({
            Name: "offers.isEachProductB1G1",
            Value: formValue?.offers?.isEachProductB1G1,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "offers.isEachProductB2G1",
            Value: formValue?.offers?.isEachProductB2G1,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "price",
            Value: formValue?.price,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "discount",
            Value: formValue?.discount,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "finalPrice",
            Value: formValue?.finalPrice,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "saveAmount",
            Value: formValue?.saveAmount,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "quantity",
            Value: formValue?.quantity,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "country",
            Value: formValue?.country,
          })
        );
        store.dispatch(
          setFormValue({
            Name: "remarkByCategory",
            Value: formValue?.remarkByCategory,
          })
        );

        return true;
      } else {
        errorToast("Data not found");
        return false;
      }
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};
export let deleteProductImg = async (id, public_id) => {
  let reqBody = { imgId: public_id };
  try {
    store.dispatch(showLoader());
    let URL = `/delete-product-img/${id}`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());
    if (res.data.status === "success" && res.data.fileResult.result === "ok") {
      successToast("Image delete success");
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};
export let updateProduct = async (id, formData) => {
  try {
    store.dispatch(showLoader());
    let URL = `${baseUrl}/update-product/${id}`;
    let res = await axios.post(URL, formData, AxiosHeader);
    store.dispatch(hideLoader());

    if (
      res?.data?.status === "success" &&
      (res?.data?.fileResult?.modifiedCount === 1 ||
        res?.data?.infoResult?.modifiedCount === 1)
    ) {
      successToast("Product update success");
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};

// dropdown category list
export let dropdownCategoryList = async () => {
  try {
    // store.dispatch(showLoader());
    let URL = "/dropdown-category/1/1000/0";
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      store.dispatch(setDropdownCategoryList(res?.data?.data?.rows));
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.log(error);
    store.dispatch(hideLoader());
    return false;
  }
};

// dropdown sub-category list
export let dropdownSubCategoryList = async () => {
  try {
    // store.dispatch(showLoader());
    let URL = "/dropdown-subcategory/1/5000/0";
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      store.dispatch(setDropdownSubCategoryList(res.data.data?.[0]?.rows));
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.log(error);
    store.dispatch(hideLoader());
    return false;
  }
};
// dropdown sub sub-category list
export let dropdownSubSubCategoryList = async () => {
  try {
    // store.dispatch(showLoader());
    let URL = "/list-sub-subcategory/1/5000/0";
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      store.dispatch(setDropdownSubSubCategoryList(res.data.data?.[0]?.rows));
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.log(error);
    store.dispatch(hideLoader());
    return false;
  }
};

// dropdown brand list
export let dropdownBrandList = async () => {
  try {
    // store.dispatch(showLoader());
    let URL = "/dropdown-brand";
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      store.dispatch(setDropdownBrandList(res.data.data));
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.log(error);
    store.dispatch(hideLoader());
    return false;
  }
};
