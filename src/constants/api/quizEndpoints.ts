export const QUIZ_API = {
    get_catalog: () => `/quizzes/getcatalog`,
    get_list: () => `/quizzes/getlist`,
    get_paginated_catalog: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/quizzes/getpaginatedcatalog?page=${page}&perPage=${perPage}&query=${query}`,
    get_paginated_list: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/quizzes/getpaginatedlist?page=${page}&perPage=${perPage}&query=${query}`,
    get_paginated_catalog_for_user: (page: string | number = 1, perPage: string | number = 12, query: string = '') =>
        `/quizzes/getpaginatedcatalogbyuser?page=${page}&perPage=${perPage}&query=${query}`,
    get_by_id: (id: string | number) => `/quizzes/getbyid/${id}`,
    get_by_quiz_id: (quizId: string | number) => `/quizzes/getbyquizid/${quizId}`,
    create: () => `/quizzes/create`,
    edit: (id: string | number) => `/quizzes/update/${id}`,
    block: (id: string | number) => `/quizzes/block/${id}`,
    unblock: (id: string | number) => `/quizzes/unblock/${id}`,
    delete: (id: string | number) => `/quizzes/delete/${id}`,
    start_quiz: () => `/quizzes/startquiz`,
    submit_quiz: () => `/quizzes/submitquiz`,
    is_completed_quiz: () => `/quizzes/iscompletedquiz`
};
