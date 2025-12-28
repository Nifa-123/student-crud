import axios from "axios";

const commonApi = async (method, url, reqBody) => {
  let configOBJ = {
    method: method,
    url: url,
    data: reqBody,
  };
  return await axios(configOBJ)
    .then((res) => {
      return res;
    })
    .catch((err) => {
      return err;
    });
};
export default commonApi