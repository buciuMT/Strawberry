export default defineContentScript({
  matches: ["*://*.google.com/*"],
  main() {
    console.log("Strawberry Content Script Loaded");
  },
});
