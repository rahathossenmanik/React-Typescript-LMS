export const COURSE_API = {
    get_catalog: () => `/courses/getcatalog`,
    get_list: () => `/courses/getlist`,
    get_paginated_catalog: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/courses/getpaginatedcatalog?page=${page}&perPage=${perPage}&query=${query}`,
    get_paginated_list: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/courses/getpaginatedlist?page=${page}&perPage=${perPage}&query=${query}`,
    get_paginated_catalog_for_user: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/courses/getpaginatedcatalogbyuser?page=${page}&perPage=${perPage}&query=${query}`,
    get_by_id: (id: string | number) => `/courses/getbyid/${id}`,
    get_course_preview: (courseId: string | number) => `/courses/getcoursepreview/${courseId}`,
    get_by_course_id: (courseId: string | number) => `/courses/getbycourseid/${courseId}`,
    create: () => `/courses/create`,
    is_enrolled: () => `/courses/isenrolled`,
    enroll_course: () => `/courses/enrollcourse`,
    update_course_progress: () => `/courses/updatecourseprogress`,
    edit: (id: string | number) => `/courses/update/${id}`,
    block: (id: string | number) => `/courses/block/${id}`,
    unblock: (id: string | number) => `/courses/unblock/${id}`,
    delete: (id: string | number) => `/courses/delete/${id}`
};
