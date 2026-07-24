// notification.js
export function requestNotification() {
  // Ask user permission
  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      // Show welcome notification
      new Notification("Welcome to QuizMaker!", {
        body: "You’ll get updates when new quizzes are available.",
        icon: "/icons/icon-192x192.png",
      });
    }
  });
}

// Optional: function to trigger custom notification
export function sendQuizNotification() {
  new Notification("New Quiz Available!", {
    body: "Try out the latest Science Quiz now!",
    icon: "/icons/icon-192x192.png",
  });
}
