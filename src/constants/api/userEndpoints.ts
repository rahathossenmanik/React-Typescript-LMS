export const USER_API = {
    update: () => `/users/update`,
    change_password: () => `/users/change-password`,
    get_list: () => `/users/getall`,
    get_paginated_catalog: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/users/getall?page=${page}&perPage=${perPage}&query=${query}`,
    get_by_user_id: (userId: string) => `/users/getbyuserid/${userId}`,
    change_user_role: () => `/users/changeuserrole/`,
    delete: (id: string | number) => `/users/delete/${id}`
};