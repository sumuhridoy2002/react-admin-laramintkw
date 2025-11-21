import axios from "axios";
import baseUrl from "../utils/baseUrl/baseUrl";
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

export let setOffersBrandWiseB1G1OrB2G1Request = async (
  brandId,
  isCategoryBrandB1G1,
  isCategoryBrandB2G1
) => {
  let postBody = {
    brandId: brandId,
    isCategoryBrandB1G1: isCategoryBrandB1G1,
    isCategoryBrandB2G1: isCategoryBrandB2G1,
  };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/set-offers-by-brand-in-products";
    let res = await axiosInstance.post(URL, postBody);
    store.dispatch(hideLoader());

    if (res?.data?.status === "success" && res?.data?.data?.modifiedCount > 0) {
      successToast("Offers set successfully");
      return true;
    } else if (
      res?.data?.status === "success" &&
      res?.data?.data === "No product found"
    ) {
      errorToast(res?.data?.data);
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

export let checkOffersBrandWiseB1G1Request = async (brandId) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/check-offers-by-brand-b1g1/${brandId}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res?.data?.status === "success" && res?.data?.data == true) {
      return true;
    } else if (res?.data?.status === "success" && res?.data?.data == false) {
      return false;
    } else {
      errorToast("Request fail. Please try again");
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
  }
};

export let checkOffersBrandWiseB2G1Request = async (brandId) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/check-offers-by-brand-b2g1/${brandId}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res?.data?.status === "success" && res?.data?.data == true) {
      return true;
    } else if (res?.data?.status === "success" && res?.data?.data == false) {
      return false;
    } else {
      errorToast("Request fail. Please try again");
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
  }
};

export let setOffersCategoryWiseB1G1OrB2G1Request = async (
  categoryId,
  isCategoryBrandB1G1,
  isCategoryBrandB2G1
) => {
  let postBody = {
    categoryId: categoryId,
    isCategoryBrandB1G1: isCategoryBrandB1G1,
    isCategoryBrandB2G1: isCategoryBrandB2G1,
  };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/set-offers-by-category-in-products";
    let res = await axiosInstance.post(URL, postBody);
    store.dispatch(hideLoader());

    if (res?.data?.status === "success" && res?.data?.data?.modifiedCount > 0) {
      successToast("Offers set successfully");
      return true;
    } else if (
      res?.data?.status === "success" &&
      res?.data?.data === "No product found"
    ) {
      errorToast(res?.data?.data);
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

export let checkOffersCategoryWiseB1G1Request = async (categoryId) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/check-offers-by-category-b1g1/${categoryId}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res?.data?.status === "success" && res?.data?.data == true) {
      return true;
    } else if (res?.data?.status === "success" && res?.data?.data == false) {
      return false;
    } else {
      errorToast("Request fail. Please try again");
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
  }
};

export let checkOffersCategoryWiseB2G1Request = async (categoryId) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/check-offers-by-category-b2g1/${categoryId}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res?.data?.status === "success" && res?.data?.data == true) {
      return true;
    } else if (res?.data?.status === "success" && res?.data?.data == false) {
      return false;
    } else {
      errorToast("Request fail. Please try again");
    }
  } catch (e) {
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
  }
};

export let updateProductEachB1G1OrB2G1MultipleProductsRequest = async (
  data
) => {
  try {
    store.dispatch(showLoader());
    let URL = `${baseUrl}/set-offers-each-product`;
    let res = await axiosInstance.post(URL, data);
    store.dispatch(hideLoader());

    if (res?.data?.status === "success" && res?.data?.data?.modifiedCount > 0) {
      successToast("Each product update success");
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

export let updateProductEachAndDefferentB1G1OrB2G1MultipleProductsRequest =
  async (data) => {
    try {
      store.dispatch(showLoader());
      let URL = `${baseUrl}/set-offers-by-each-and-different-multiple-products`;
      let res = await axiosInstance.post(URL, data);
      store.dispatch(hideLoader());

      if (
        res?.data?.status === "success" &&
        res?.data?.data?.modifiedCount > 0
      ) {
        successToast("Each/different product update success");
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
