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
} from "../redux/features/coupon/couponSlice";

export let createCouponRequest = async (name, expiry, discound) => {
  let postBody = { name, expiry, discound };
  try {
    store.dispatch(showLoader());
    let URL = "/coupon";
    let res = await axiosInstance.post(URL, postBody);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      successToast("Coupon create success");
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
export let listCouponRequest = async (pageNo, perPage, searchKeyword) => {
  try {
    store.dispatch(showLoader());
    let URL = `/all-coupon/${pageNo}/${perPage}/${searchKeyword}`;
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
export let deleteCouponRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/delete-coupon/${id}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success" && res.data.data.deletedCount === 1) {
      successToast("Coupon delete success");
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
export let detailsCouponRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/coupon-details/${id}`;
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
export let updateCouponRequest = async (id, name, expiry, discound) => {
  let reqBody = { id, name, expiry, discound };
  try {
    store.dispatch(showLoader());
    let URL = `/update-coupon`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());
    if (res.data.status === "success") {
      successToast("Coupon update success");
      return true;
    } else if (res.data.data.includes("MongoServerError: E11000 duplicate")) {
      errorToast("Coupon already exits!");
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
