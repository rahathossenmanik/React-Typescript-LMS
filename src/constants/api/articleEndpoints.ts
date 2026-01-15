export const ARTICLE_API = {
    get_catalog: () => `/articles/getcatalog`,
    get_list: () => `/articles/getlist`,
    get_paginated_catalog: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/articles/getpaginatedcatalog?page=${page}&perPage=${perPage}&query=${query}`,
    get_paginated_list: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/articles/getpaginatedlist?page=${page}&perPage=${perPage}&query=${query}`,
    get_by_id: (id: string | number) => `/articles/getbyid/${id}`,
    get_by_article_id: (articleId: string | number) => `/articles/getbyarticleid/${articleId}`,
    create: () => `/articles/create`,
    edit: (id: string | number) => `/articles/update/${id}`,
    block: (id: string | number) => `/articles/block/${id}`,
    unblock: (id: string | number) => `/articles/unblock/${id}`,
    delete: (id: string | number) => `/articles/delete/${id}`
};
