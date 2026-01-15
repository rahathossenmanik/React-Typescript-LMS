export const VIDEO_API = {
    get_catalog: () => `/videos/getcatalog`,
    get_list: () => `/videos/getlist`,
    get_paginated_catalog: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/videos/getpaginatedcatalog?page=${page}&perPage=${perPage}&query=${query}`,
    get_paginated_list: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/videos/getpaginatedlist?page=${page}&perPage=${perPage}&query=${query}`,
    get_by_id: (id: string | number) => `/videos/getbyid/${id}`,
    get_by_video_id: (videoId: string | number) => `/videos/getbyvideoid/${videoId}`,
    create: () => `/videos/create`,
    edit: (id: string | number) => `/videos/update/${id}`,
    block: (id: string | number) => `/videos/block/${id}`,
    unblock: (id: string | number) => `/videos/unblock/${id}`,
    delete: (id: string | number) => `/videos/delete/${id}`
};
