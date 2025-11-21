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

export let addTermAndConditionsPrivacyPolicyRequest = async (data) => {
  let reqBody = { termOfCondition: data };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/add-term-of-condition";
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

export let listTermAndConditionsPrivacyPolicyRequest = async () => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/list-term-of-condition";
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

export let detailsTermAndConditionsPrivacyPolicyRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/get-term-of-condition-by-id/${id}`;
    let res = await axiosInstance.get(URL);
    store.dispatch(hideLoader());

    if (res.data.status === "success") {
      store.dispatch(setDetails(res.data?.data));
      store.dispatch(setFormValue(res.data?.data?.[0]?.termOfCondition));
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

export let updateTermAndConditionsPrivacyPolicyRequest = async (id, data) => {
  let reqBody = { termOfCondition: data };
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + `/update-term-of-condition/${id}`;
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

export let deleteTermAndConditionsPrivacyPolicyRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = baseUrl + "/delete-term-of-condition/" + id;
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
