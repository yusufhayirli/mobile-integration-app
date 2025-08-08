import 'dotenv/config';

export default {
  expo: {
    name: "mobile-device-info",
    slug: "mobile-device-info",
    version: "1.0.0",
    extra: {
      API_URL: process.env.API_URL,
    },
  },
};