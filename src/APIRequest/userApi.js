import AxiosInstance from "../utils/axios/axios";
import Cookies from "js-cookie";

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
  setUserData,
  setToken,
  setUserEmail,
  setOtp,
  sessionDestroy,
  getToken,
} from "../utils/sessionHelper/sessionHelper";
import {
  setAllUserForAdmin,
  setFormValue,
  setUserDetails,
} from "../redux/features/userAndAdmin/userAndAdminSlice";
import axios from "axios";
import baseUrl from "../utils/baseUrl/baseUrl";

const AxiosHeader = {
  headers: { token: getToken(), "Content-Type": "multipart/form-data" },
};

export let registrationRequest = async (
  firstName,
  lastName,
  email,
  password,
  mobile
) => {
  let postBody = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: password,
    mobile: mobile,
  };
  try {
    store.dispatch(showLoader());
    let URL = "/registration";
    let PostBody = postBody;
    let res = await AxiosInstance.post(URL, PostBody);
    store.dispatch(hideLoader());
    if (res.status === 200) {
      if (res.data["status"] === "fail") {
        if (res.data.data.keyPattern.email === 1) {
          errorToast("Email already exits!");
          return false;
        }
        if (res.data.data.keyPattern.mobile === 1) {
          errorToast("Mobile Number already exits!");
          return false;
        }
      } else {
        successToast("Registration Success");
        return true;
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

export let loginRequest = async (email, password) => {
  let url = `/admin-login`;
  let postBody = { email, password };

  try {
    store.dispatch(showLoader());
    let data = await AxiosInstance.post(url, postBody);

    if (data.data.status === "success") {
      // Cookies.remove("token");
      // Cookies.set("token", data?.data?.token);
      setUserData(data.data.data);
      setToken(data.data.token);

      successToast("Login Success");
      store.dispatch(hideLoader());
      return true;
    } else {
      errorToast("Invalid Credentials");
      store.dispatch(hideLoader());
      return false;
    }
  } catch (error) {
    errorToast("Something went wrong");
    store.dispatch(hideLoader());
    return false;
  }
};

export let sendOtpEmailForForgetPassword = async (email) => {
  let url = `/verify-email/${email}`;

  try {
    store.dispatch(showLoader());
    let sendEmail = await AxiosInstance.get(url);
    if (
      sendEmail.data.status === "fail" &&
      sendEmail.data.data === "Email Not Found!"
    ) {
      errorToast(sendEmail.data.data);
      store.dispatch(hideLoader());
      return false;
    } else {
      successToast(`OTP send to "${email}"`);
      setUserEmail(email);
      store.dispatch(hideLoader());
      return true;
    }
  } catch (error) {
    store.dispatch(hideLoader());
    errorToast("Something went wrong");
    return false;
  }
};
export let verifyOtp = async (email, otp) => {
  let url = `verify-otp/${email}/${otp}`;

  try {
    store.dispatch(showLoader());
    let verifyOtp = await AxiosInstance.get(url);
    if (verifyOtp.data["status"] === "success") {
      successToast(`OTP verify success"`);
      setOtp(otp);
      store.dispatch(hideLoader());
      return true;
    } else {
      errorToast(verifyOtp.data["data"]);
      store.dispatch(hideLoader());
      return false;
    }
  } catch (error) {
    store.dispatch(hideLoader());
    errorToast("Something went wrong");
    return false;
  }
};
export let createNewPassword = async (email, otpCode, password) => {
  let url = `/reset-password`;
  let postBody = { email: email, otpCode: otpCode, password: password };
  try {
    store.dispatch(showLoader());
    let createNewPassword = await AxiosInstance.post(url, postBody);

    if (createNewPassword.data["status"] === "success") {
      successToast("Password change Success!");
      store.dispatch(hideLoader());
      return true;
    } else {
      errorToast(createNewPassword.data["data"]);
      store.dispatch(hideLoader());
      return false;
    }
  } catch (error) {
    store.dispatch(hideLoader());
    errorToast("Something went wrong");
    return false;
  }
};
// export let getUserInfo = async () => {
//   let url = `${baseUrl}/user-details`;
//   try {
//     store.dispatch(showLoader());
//     let userDetails = await axios.get(url, AxiosHeader);

//     if (userDetails.data["status"] === "success") {
//       store.dispatch(hideLoader());
//       store.dispatch(setUserDetails(userDetails.data["data"][0]));
//       return true;
//     } else {
//       ErrorToast("User not found!");
//       store.dispatch(hideLoader());
//       return false;
//     }
//   } catch (error) {
//     store.dispatch(hideLoader());
//     ErrorToast("Something went wrong");
//     return false;
//   }
// };
export let updateUserInfo = async (
  id,
  email,
  firstName,
  lastName,
  mobile,
  images
) => {
  let url = `${baseUrl}/user-udpate-by-user/${id}`;
  let postBody = {
    id,
    email,
    firstName,
    lastName,
    mobile,
    images,
  };
  try {
    store.dispatch(showLoader());
    let userDetails = await axios.post(url, postBody, AxiosHeader);

    if (userDetails.data["status"] === "success") {
      store.dispatch(hideLoader());
      setUserData(userDetails?.data?.data);
      successToast("Profile Update Success");
      return true;
    } else {
      errorToast("User not found!");
      store.dispatch(hideLoader());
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

// --------------For Admin------------------------------------------------------------------------

export let getUsersForAdminRequest = async (pageNo, perPage, searchKeyword) => {
  try {
    store.dispatch(showLoader());
    let URL = `/all-user/${pageNo}/${perPage}/${searchKeyword}`;
    let res = await AxiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data?.data[0]?.total?.length > 0) {
      store.dispatch(setAllUserForAdmin(res.data?.data[0]));
      return true;
    } else {
      store.dispatch(setAllUserForAdmin([]));
      errorToast("Data not found!");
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

export let getUserDetailsByAdminRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/user-detail-by-admin/${id}`;
    let res = await AxiosInstance.get(URL);

    store.dispatch(hideLoader());
    if (res.data?.data.length > 0) {
      let formValue = res.data?.data[0];
      store.dispatch(setUserDetails(res.data?.data[0]));
      store.dispatch(setFormValue({ Name: "role", Value: formValue.role }));
      store.dispatch(
        setFormValue({
          Name: "isBlock",
          Value: formValue.isBlock,
        })
      );
      return true;
    } else {
      errorToast("Data not found!");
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

export let userUpdateByAdminRequest = async (id, role, isBlock) => {
  let reqBody = { role, isBlock };
  try {
    store.dispatch(showLoader());

    let URL = `/user-udpate-by-admin/${id}`;
    let res = await AxiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());
    if (res.data?.status === "success") {
      if (res.data?.data?.modifiedCount === 1) {
        successToast("User update success");
        return true;
      } else {
        errorToast("Request fail, Please try again.");
        return false;
      }
    } else {
      errorToast("fail. Please try again.");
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

// ------------------- ///////////////////////////////////////
export let getAdminForAdminRequest = async (pageNo, perPage, searchKeyword) => {
  try {
    store.dispatch(showLoader());
    let URL = `/all-admin/${pageNo}/${perPage}/${searchKeyword}`;
    let res = await AxiosInstance.get(URL);
    store.dispatch(hideLoader());
    if (res.data?.data[0]?.total?.length > 0) {
      store.dispatch(setAllUserForAdmin(res.data?.data[0]));
      return true;
    } else {
      store.dispatch(setAllUserForAdmin([]));
      errorToast("Data not found!");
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

export let getAdminDetailsByAdminRequest = async (id) => {
  try {
    store.dispatch(showLoader());
    let URL = `/user-detail-by-admin/${id}`;
    let res = await AxiosInstance.get(URL);

    store.dispatch(hideLoader());
    if (res.data?.data.length > 0) {
      let formValue = res.data?.data[0];
      store.dispatch(setUserDetails(res.data?.data[0]));
      store.dispatch(setFormValue({ Name: "role", Value: formValue.role }));
      store.dispatch(
        setFormValue({
          Name: "isBlock",
          Value: formValue.isBlock,
        })
      );
      return true;
    } else {
      errorToast("Data not found!");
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

export let adminUpdateByAdminRequest = async (id, role, isBlock) => {
  let reqBody = { role, isBlock };
  try {
    store.dispatch(showLoader());

    let URL = `/user-udpate-by-admin/${id}`;
    let res = await AxiosInstance.post(URL, reqBody);
    store.dispatch(hideLoader());
    if (res.data?.status === "success") {
      if (res.data?.data?.modifiedCount === 1) {
        successToast("User update success");
        return true;
      } else {
        errorToast("Request fail, Please try again.");
        return false;
      }
    } else {
      errorToast("fail. Please try again.");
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
