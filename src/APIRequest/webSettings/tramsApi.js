import axios from "axios";
import axiosInstance from "../../utils/axios/axios";
import baseUrl from "../../utils/baseUrl/baseUrl";
import {
  successToast,
  errorToast,
} from "../../utils/notificationAlert/notificationAlert";
import store from "../../redux/store";
import {
  hideLoader,
  showLoader,
} from "../../redux/features/settings/setttingsSlice";

import {
  getToken,
  sessionDestroy,
} from "../../utils/sessionHelper/sessionHelper";

const AxiosHeader = {
  withCredentials: true,
  headers: { token: getToken(), "Content-Type": "multipart/form-data" },
};

export let createTermsImgRequest = async (images) => {
  let postBody = {
    images,
  };
  try {
    store.dispatch(showLoader());
    let URL =
      baseUrl +
      "/add-term-of-use/" +
      process.env.REACT_APP_WEB_SETTINGS_COLLECTION_OBJECT_ID;
    let res = await axios.post(URL, postBody, AxiosHeader);
    store.dispatch(hideLoader());

    if (
      res.data.status === "success" &&
      res.data?.fileResult?.modifiedCount == 1
    ) {
      successToast("Image upload success");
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

export let deleteTermsImgRequest = async (publicId) => {
  let reqBody = { imgId: publicId };
  try {
    store.dispatch(showLoader());
    let URL =
      baseUrl +
      "/delete-term-of-use/" +
      process.env.REACT_APP_WEB_SETTINGS_COLLECTION_OBJECT_ID;
    let res = await axiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());

    if (res.data.status === "success" && res.data.fileResult.result == "ok") {
      successToast("Image delete success!");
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
