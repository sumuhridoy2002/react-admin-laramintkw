import axios from "axios";
import axiosInstance from "../utils/axios/axios";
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

import {
  setDetails,
  setList,
  setTotal,
} from "../redux/features/orders/ordersSlice";
import { getToken, sessionDestroy } from "../utils/sessionHelper/sessionHelper";

const AxiosHeader = {
  withCredentials: true,
  headers: {
    token: getToken(),
    "Content-Type": "application/json",
  },
};
export let getAllOrders = async (pageNo, perPage, searchKeyword) => {
  try {
    store.dispatch(showLoader());
    let URL =
      baseUrl +
      `/get-all-order-for-admin/${pageNo}/${perPage}/${searchKeyword}`;
    let res = await axios.get(URL, AxiosHeader);

    store.dispatch(hideLoader());
    if (res.data?.status === "success" && res.data?.data?.rows?.length > 0) {
      store.dispatch(setList(res.data?.data?.rows));
      store.dispatch(setTotal(res.data?.data?.total));

      return true;
    } else if (res.data?.data?.total === 0) {
      store.dispatch(setList([]));
      store.dispatch(setTotal([]));
      errorToast("Data not found");
      return false;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};

export let getOrderDetails = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/get-order-details-for-admin/${id}`;
    let res = await axios.get(URL, AxiosHeader);

    store.dispatch(hideLoader());
    if (res.data?.status === "success" && res.data?.data?.length > 0) {
      store.dispatch(setDetails(res.data?.data[0]));
      return true;
    } else if (res.data?.data?.length === 0) {
      errorToast("Data not found");
      return false;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};
export let changeOrderStatus = async (id, data) => {
  let data1 = { orderStatus: data };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/change-order-status-for-admin/${id}`;
    let res = await axios.post(URL, data1, AxiosHeader);

    store.dispatch(hideLoader());

    if (res.data?.status === "success") {
      successToast("Order status change success!");
      return true;
    } else if (res.data?.status === "fail") {
      errorToast(res.data?.data);
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    store.dispatch(hideLoader());
    errorToast("Something Went Wrong");
    return false;
  }
};
