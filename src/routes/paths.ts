// ----------------------------------------------------------------------

const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
};

// ----------------------------------------------------------------------

export const paths = {
  // AUTH
  auth: {
    jwt: {
      signIn: `${ROOTS.AUTH}/jwt/sign-in`,
      signUp: `${ROOTS.AUTH}/jwt/sign-up`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    profile: `${ROOTS.DASHBOARD}/profile`,
    visitors: {
      root: `${ROOTS.DASHBOARD}/visitors`,
      details: (id: string) => `${ROOTS.DASHBOARD}/visitors/${id}`,
    },
    receipt: {
      root: `${ROOTS.DASHBOARD}/receipt`,
    },
    about: {
      root: `${ROOTS.DASHBOARD}/about`,
      employee: `${ROOTS.DASHBOARD}/about/employee`,
      employeeRole: `${ROOTS.DASHBOARD}/about/employee-role`,
      employeeRoleNew: `${ROOTS.DASHBOARD}/about/employee-role/new`,
      employeeRoleEdit: (id: string) => `${ROOTS.DASHBOARD}/about/employee-role/${id}/edit`,
      tablePlanner: `${ROOTS.DASHBOARD}/about/table-planner`,
      integration: `${ROOTS.DASHBOARD}/about/integration`,
    },
    menu: {
      root: `${ROOTS.DASHBOARD}/menu`,
      category: `${ROOTS.DASHBOARD}/menu/category`,
      categoryNew: `${ROOTS.DASHBOARD}/menu/category/new`,
      categoryEdit: (id: string) => `${ROOTS.DASHBOARD}/menu/category/${id}/edit`,
      position: `${ROOTS.DASHBOARD}/menu/position`,
      positionNew: `${ROOTS.DASHBOARD}/menu/position/new`,
      positionEdit: (id: string) => `${ROOTS.DASHBOARD}/menu/position/${id}/edit`,
      prepackList: `${ROOTS.DASHBOARD}/menu/prepack`,
      prepackNew: `${ROOTS.DASHBOARD}/menu/prepack/new`,
      prepackEdit: (id: string) => `${ROOTS.DASHBOARD}/menu/prepack/${id}/edit`,
    },
    reservations: `${ROOTS.DASHBOARD}/reservations`,
  },
};
