import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SignupView from '../views/SignupView.vue'
import LoginView from '../views/LoginView.vue'
import AboutView from '../views/AboutView.vue'
import AddPost from '../views/AddPost.vue'
import APost from '../views/APost.vue'
import auth from "../../auth.js";

const routes = [
  {
    path: "/",
        name: "home",
        component: HomeView,
        beforeEnter: async(to, from, next) => {
            let authResult = await auth.authenticated();
            if (!authResult) {
                next('/login')
            } else {
                next();
            }
        }
    },
  {
  path: '/signup',
  name: 'signup',
  component: SignupView
  },
    {
  path: '/login',
  name: 'login',
  component: LoginView
  },
    {
  path: '/about',
  name: 'about',
  component: AboutView
  },
      {
  path: '/addpost',
  name: 'addpost',
  component: AddPost,
    beforeEnter: async(to, from, next) => {
      let authResult = await auth.authenticated();
        if (!authResult) {
              next('/login')
          } else {
              next();
          }
      }
  },
  {
  path: "/api/apost/:id",
  name: "APost",
  component: APost,
      beforeEnter: async(to, from, next) => {
      let authResult = await auth.authenticated();
        if (!authResult) {
              next('/login')
          } else {
              next();
          }
      }
  },
  { //will route to AllPosts view if none of the previous routes apply
  path: "/:catchAll(.*)",
  name: "HomeView",
  component: HomeView,
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
