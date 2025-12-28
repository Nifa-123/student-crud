import { BaseUrl } from "./BaseUrl";
import commonApi from "./commonApi";

export const getTodo = async () => {
  return await commonApi("get", `${BaseUrl}/todo`, "");
};

export const createTodo = async (reqBody) => {
  return await commonApi("post", `${BaseUrl}/todo`, reqBody);
};

export const deleteTodo = async (id) => {
  return await commonApi("delete", `${BaseUrl}/todo/${id}`, {});
};

export const editTodo = async (id, reqBody) => {
  return await commonApi("put", `${BaseUrl}/todo/${id}`, reqBody);
};
