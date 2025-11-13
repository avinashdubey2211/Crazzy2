import axios from "axios";
import { BaseUrl, Token } from "../../config/Url";
import { API_URLS } from "../../config/ApiUrl";

export const SendOtpFn = (req) => {
  try {
    const res = axios.post(BaseUrl + API_URLS.Login, req, {
      headers: {
        Authorization: Token,
      },
    });

    return res;
  } catch (e) {
    throw new Error(e);
  }
};

export const VerifyOtpFn = (req) => {
  try {
    const res = axios.post(BaseUrl + API_URLS.verify_otp, req, {
      headers: {
        Authorization: Token,
      },
    });

    return res;
  } catch (e) {
    throw new Error(e);
  }
};
