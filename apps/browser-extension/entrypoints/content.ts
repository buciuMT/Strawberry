export default defineContentScript({
  matches: ["*://*/*"],
  main() {
    console.log("Strawberry Content Script Loaded");
  },
});
