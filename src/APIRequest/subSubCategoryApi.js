import axiosInstance from "../utils/axios/axios";
import {
  successToast,
  errorToast,
} from "../utils/notificationAlert/notificationAlert";
import store from "../redux/store";
import {
  hideLoader,
  showLoader,
} from "../redux/features/settings/setttingsSlice";

import {
  setDetails,
  setList,
  setTotal,
  setDropdownSubCategoryList,
} from "../redux/features/subSubCategory/subSubCategorySlice";

export let createSubSubCategoryRequest = async (name, subCategoryId) => {
  let postBody = { name, subCategoryId };
  try {
    store.dispatch(showLoader());
    let URL = "/create-sub-subcategory";
    let res = await axiosInstance.post(URL, postBody);

    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      successToast("Sub Sub-category create success");
      return true;
    } else if (res.data.data.keyPattern.name === 1) {
      errorToast(`"${name}" already exits`);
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
export let listSubSubCategoryRequest = async (
  pageNo,
  perPage,
  searchKeyword
) => {
  try {
    store.dispatch(showLoader());
    let URL = `/list-sub-subcategory/${pageNo}/${perPage}/${searchKeyword}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      if (res.data.data[0].rows.length > 0) {
        store.dispatch(setList(res.data.data[0].rows));
        store.dispatch(setTotal(res.data.data[0].total[0].count));
        return true;
      } else {
        store.dispatch(setList([]));
        store.dispatch(setTotal([]));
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
export let deleteSubSubCategoryRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/delete-sub-subcategory/${id}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      successToast("Sub Sub-category delete success");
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
export let detailsSubSubCategoryRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/sub-subcategory-details/${id}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      store.dispatch(setDetails(res.data.data));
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
export let updateSubSubCategoryRequest = async (
  id,
  subSubCategory,
  subCategoryId
) => {
  let reqBody = { name: subSubCategory, subCategoryId: subCategoryId };
  try {
    store.dispatch(showLoader());
    let URL = `/update-sub-subcategory/${id}`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      successToast("Sub-category update success");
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

export let dropdownSubCategoryListRequest = async () => {
  try {
    // store.dispatch(showLoader());
    let URL = "/dropdown-subcategory/1/1000/0";
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      store.dispatch(setDropdownSubCategoryList(res?.data?.data[0]?.rows));
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (error) {
    errorToast("Something went wrong");
    store.dispatch(hideLoader());
    return false;
  }
};
