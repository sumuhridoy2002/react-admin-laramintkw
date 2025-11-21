import axiosInstance from "../../utils/axios/axios";
import baseUrl from "../../utils/baseUrl/baseUrl";
import store from "../../redux/store";
import {
  successToast,
  errorToast,
} from "../../utils/notificationAlert/notificationAlert";

import {
  hideLoader,
  showLoader,
} from "../../redux/features/settings/setttingsSlice";
import { sessionDestroy } from "../../utils/sessionHelper/sessionHelper";
import {
  setDetails,
  setFormValue,
  setList,
} from "../../redux/features/privacyPolicy/privacyPolicySlice";

export let addAboutUsPrivacyPolicyRequest = async (data) => {
  let reqBody = { aboutUs: data };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/add-about-us";
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      successToast("Added Success");
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    errorToast("Something Went Wrong");
    return false;
  }
};

export let listAboutUsPrivacyPolicyRequest = async () => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/list-about-us";
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      store.dispatch(setList(res.data?.data));
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    errorToast("Something Went Wrong");
    return false;
  }
};

export let detailsAboutUsPrivacyPolicyRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/get-about-us-by-id/${id}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      store.dispatch(setDetails(res.data?.data));
      store.dispatch(setFormValue(res.data?.data?.[0]?.aboutUs));
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    errorToast("Something Went Wrong");
    return false;
  }
};

export let updateAboutUsPrivacyPolicyRequest = async (id, data) => {
  let reqBody = { aboutUs: data };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/update-about-us/${id}`;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      successToast("Udpate Success");
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    errorToast("Something Went Wrong");
    return false;
  }
};

export let deleteAboutUsPrivacyPolicyRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/delete-about-us/" + id;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if ((res.data.status === "success", res.data?.data?.deletedCount === 1)) {
      successToast("Delete Success");
      return true;
    } else {
      errorToast("Request fail. Please try again");
      return false;
    }
  } catch (e) {
    store.dispatch(hideLoader());
    if (e?.response?.status == 401) {
      sessionDestroy();
    }
    errorToast("Something Went Wrong");
    return false;
  }
};
