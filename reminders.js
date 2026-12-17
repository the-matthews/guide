// Notifications only. No interception or caching of page requests.
self.addEventListener("push", event => {
  event.waitUntil(self.registration.showNotification("The Matthews", {
    body:"You have a saved event tomorrow. Open My Matthews for details.",
    tag:"matthews-tomorrow",icon:"/icon-192.png"
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.openWindow("/#saved"));
});
