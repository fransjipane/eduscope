import { myAxios } from "@/instances/myAxios";
import type { ApiResponse, Category } from "@/types";

const getCategories = async () => {
  return await myAxios.get<ApiResponse<Category[]>>('/categories')
  }

export {getCategories}
