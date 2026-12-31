// Start, once every part of the app has loaded.
const hot=window.claude?.hot;hot?.ready?hot.ready(start):start(hot?.data);
