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

import { getToken, sessionDestroy } from "../utils/sessionHelper/sessionHelper";

const AxiosHeader = {
  withCredentials: true,
  headers: {
    token: getToken(),
    "Content-Type": "application/json",
  },
};

export let refundCashbackRequest = async (refundCashback, trxID, reason) => {
  let data1 = { amount: refundCashback, reason: reason };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/refund/${trxID}`;
    let res = await axios.post(URL, data1, AxiosHeader);

    store.dispatch(hideLoader());
    if (res.data?.status === "success") {
      successToast("Refund/Cashback success!");
      return true;
    } else if (res.data?.status === "fail") {
      errorToast("Refund/Cashback fail. Please try again");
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
