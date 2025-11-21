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
  setCancelledReport,
  setOrderReport,
  setRunningOrderReport,
  setSalesReport,
  setReturnOrderReport,
} from "../redux/features/report/reportSlice";
import { sessionDestroy } from "../utils/sessionHelper/sessionHelper";

export let salesReportRequest = async (fromDate, toDate) => {
  let reqBody = { fromDate, toDate };
  try {
    store.dispatch(showLoader());
    let URL = `/sales-summary-report`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      if (res?.data?.data?.[0]?.total?.length > 0) {
        store.dispatch(setSalesReport(res?.data?.data?.[0]));
        return true;
      } else {
        store.dispatch(setSalesReport([]));
        errorToast("Data not found!");
        return false;
      }
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (
      e?.response?.status === 401 &&
      e?.response?.data?.status === "unauthorized"
    ) {
      // errorToast("Authentication fail. please login again");
      sessionDestroy();
      return false;
    } else {
      store.dispatch(hideLoader());
      errorToast("Something Went Wrong");
      return false;
    }
  }
};

export let cancelledReportRequest = async (fromDate, toDate) => {
  let reqBody = { fromDate, toDate };
  try {
    store.dispatch(showLoader());
    let URL = `/cancel-summary-report`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      if (res?.data?.data?.[0]?.total?.length > 0) {
        store.dispatch(setCancelledReport(res?.data?.data?.[0]));

        return true;
      } else {
        store.dispatch(setCancelledReport([]));
        errorToast("Data not found!");
        return false;
      }
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (
      e?.response?.status === 401 &&
      e?.response?.data?.status === "unauthorized"
    ) {
      // errorToast("Authentication fail. please login again");
      sessionDestroy();
      return false;
    } else {
      store.dispatch(hideLoader());
      errorToast("Something Went Wrong");
      return false;
    }
  }
};

export let returnedReportRequest = async (fromDate, toDate) => {
  let reqBody = { fromDate, toDate };
  try {
    store.dispatch(showLoader());
    let URL = `/return-summary-report`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      if (res.data.data[0].total.length > 0) {
        store.dispatch(setReturnOrderReport(res.data.data[0]));

        return true;
      } else {
        store.dispatch(setReturnOrderReport([]));
        errorToast("Data not found!");
        return false;
      }
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (
      e?.response?.status === 401 &&
      e?.response?.data?.status === "unauthorized"
    ) {
      // errorToast("Authentication fail. please login again");
      sessionDestroy();
      return false;
    } else {
      store.dispatch(hideLoader());
      errorToast("Something Went Wrong");
      return false;
    }
  }
};

export let runningOrderReportRequest = async (fromDate, toDate) => {
  let reqBody = { fromDate, toDate };
  try {
    store.dispatch(showLoader());
    let URL = `/running-order-summary-report`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      if (res?.data?.data?.[0]?.total?.length > 0) {
        store.dispatch(setRunningOrderReport(res?.data?.data?.[0]));

        return true;
      } else {
        store.dispatch(setRunningOrderReport([]));
        errorToast("Data not found!");
        return false;
      }
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (
      e?.response?.status === 401 &&
      e?.response?.data?.status === "unauthorized"
    ) {
      // errorToast("Authentication fail. please login again");
      sessionDestroy();
      return false;
    } else {
      store.dispatch(hideLoader());
      errorToast("Something Went Wrong");
      return false;
    }
  }
};

export let orderReportRequest = async (fromDate, toDate) => {
  let reqBody = { fromDate, toDate };
  try {
    store.dispatch(showLoader());
    let URL = `/order-summary-report`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      if (res?.data?.data?.[0]?.total?.length > 0) {
        store.dispatch(setOrderReport(res?.data?.data?.[0]));

        return true;
      } else {
        store.dispatch(setOrderReport([]));
        errorToast("Data not found!");
        return false;
      }
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    if (
      e?.response?.status === 401 &&
      e?.response?.data?.status === "unauthorized"
    ) {
      // errorToast("Authentication fail. please login again");
      sessionDestroy();
      return false;
    } else {
      store.dispatch(hideLoader());
      errorToast("Something Went Wrong");
      return false;
    }
  }
};
