import { myAxios } from "@/instances/myAxios";
import type { ApiResponse, Category, CategoryInput } from "@/types";

const getCategories = async () => {
  return await myAxios.get<ApiResponse<Category[]>>('/categories')
}

const updateCategory = async (payload: CategoryInput) => {
  return await myAxios.patch(`/categories/${payload.id}`, payload)
}

const addCategory = async (payload: CategoryInput) => {
  return await myAxios.post(`/categories`, payload)
}

const deleteCategory = async (id: number) => {
  return await myAxios.delete(`/categories/${id}`)
}



export {getCategories, updateCategory, addCategory, deleteCategory}
