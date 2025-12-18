import HOME from '../pages/home.jsx';
import STORIES from '../pages/stories.jsx';
import STORY_DETAIL from '../pages/story-detail.jsx';
import ABOUT from '../pages/about.jsx';
import ADMIN from '../pages/admin.jsx';
import LOGIN from '../pages/login.jsx';
import UPLOAD from '../pages/upload.jsx';
import EDIT from '../pages/edit.jsx';
import FILES from '../pages/files.jsx';
import REGISTER from '../pages/register.jsx';
import SEARCH from '../pages/search.jsx';
import PROFILE from '../pages/profile.jsx';
import SHARE from '../pages/share.jsx';
export const routers = [{
  id: "home",
  component: HOME
}, {
  id: "stories",
  component: STORIES
}, {
  id: "story-detail",
  component: STORY_DETAIL
}, {
  id: "about",
  component: ABOUT
}, {
  id: "admin",
  component: ADMIN
}, {
  id: "login",
  component: LOGIN
}, {
  id: "upload",
  component: UPLOAD
}, {
  id: "edit",
  component: EDIT
}, {
  id: "files",
  component: FILES
}, {
  id: "register",
  component: REGISTER
}, {
  id: "search",
  component: SEARCH
}, {
  id: "profile",
  component: PROFILE
}, {
  id: "share",
  component: SHARE
}]