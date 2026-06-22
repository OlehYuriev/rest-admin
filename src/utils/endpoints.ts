export const endpoints = {
  profile: {
    root: '/admin/admin/own',
    adminUpdate: '/admin/admin',
    photo: '/admin/admin/photo',
    password: '/admin/admin/password',
  },
  auth: {
    me: '/api/auth/me',
    refresh: '/admin/auth/refresh',
    signIn: '/admin/auth/sign-in',
    logout: '/admin/auth/logout',
    adminAdd: '/admin/auth/add',
  },
  admin: {
    restaurants: {
      root: '/admin/restaurants',
      logo: '/admin/restaurants/logo',
      tags: '/admin/restaurant-tags',
      images: '/admin/restaurants/restaurant-images',
      imagesDelete: '/admin/restaurants/images',
      workingInBlackout: '/admin/restaurants/set-working-in-blackout',
    },
    category: {
      categories: `/admin/restaurant-category-admin`,
      item: (id: string) => `/admin/restaurant-category-admin/${id}`,
      image: (id: string) => `/admin/restaurant-category-admin/image/${id}`,
      change: (id: string) => `/admin/restaurant-category-admin/${id}/assign-dishes`,
    },
    schedule: {
      root: (id: string) => `/admin/category-schedules/${id}`,
      category: (id: string) => `/admin/category-schedules/category/${id}`,
    },
    position: {
      dish: '/admin/restaurant-dish',
      item: (id: string) => `/admin/restaurant-dish/${id}`,
      allIngredients: '/admin/restaurant-dish/ingredients',
      hide: '/admin/restaurant-dish/hide-many',
      merchantType: (type: string) => `/admin/restaurant-dish/change-merchant-type/${type}`,
    },

    prepack: {
      root: '/admin/restaurant-prepacks-admin',
      item: (id: string) => `/admin/restaurant-prepacks-admin/${id}`,
    },

    employees: {
      root: '/admin/employees',
      update: (id: string) => `/admin/employees/${id}`,
      role: '/admin/employees/professions',
    },
    reservation: {
      root: '/admin/reservations',
      update: (id: string) => `/admin/reservations/${id}`,
    },
    user: {
      checkNumber: '/admin/users/check-number',
    },
    visitors: {
      root: '/admin/restaurant-visitors-admin',
    },
    receipt: {
      root: '/admin/restaurant-receipts',
      syncReceipt: (id: string) => `/admin/restaurant-receipts/${id}/sync`,
    },
    tableZone: {
      root: '/admin/restaurant-table-admin',
      zones: '/admin/restaurant-table-admin/zones',
      updateZone: (id: string) => `/admin/restaurant-table-admin/${id}`,
      images: (id: string) => `/admin/restaurant-table-admin/${id}/images`,
    },
    payment: {
      root: '/admin/payments/merchant',
      update: (id: string) => `/admin/payments/merchant/${id}`,
    },
  },
  poster: '/admin/poster',
};
