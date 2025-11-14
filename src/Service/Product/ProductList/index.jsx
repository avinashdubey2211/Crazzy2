import axios from "axios";
import { API_URLS } from "../../../config/ApiUrl";
import { BaseUrl, Token } from "../../../config/Url";

export const ProductListFn = (req) => {
  try {
    const res = axios.get(BaseUrl + API_URLS.Product_list, {
      params: req,

      headers: {
        Authorization: Token,
      },
    });

    return res;
  } catch (e) {
    throw new Error(e);
  }
};
