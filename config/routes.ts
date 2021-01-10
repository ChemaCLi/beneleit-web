export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        path: '/user',
        routes: [
          {
            name: 'login',
            path: '/user/login',
            component: './User/login',
          },
        ],
      },
    ],
  },
  {
    path: '/welcome',
    name: 'welcome',
    icon: 'smile',
    component: './Welcome',
  },


  {
    path: '/exercises',
    name: 'Ejercicios',
    icon: 'crown',
    access: 'canAdmin',
    component: './workouts/exercises'
  },
  {
    path: '/plans',
    name: 'Planes',
    icon: 'crown',
    access: 'canAdmin',
    component: './workouts/plans'
  },
  {
    path: '/plans/new',
    access: 'canAdmin',
    component: './workouts/plan-details',
    exact: true
  },
  {
    path: '/plans/:id',
    access: 'canAdmin',
    component: './workouts/plan-details'
  },

  {
    path: '/admin',
    name: 'admin',
    icon: 'crown',
    access: 'canAdmin',
    component: './Admin',
    routes: [
      {
        path: '/admin/sub-page',
        name: 'sub-page',
        icon: 'smile',
        component: './Welcome',
      },
    ],
  },
  {
    name: 'list.table-list',
    icon: 'table',
    path: '/list',
    component: './TableList',
  },
  {
    path: '/',
    redirect: '/welcome',
  },
  {
    component: './404',
  },
];
