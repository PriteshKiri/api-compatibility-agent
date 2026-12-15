function getNotificationRecipient(user) {
  return user.email.toLowerCase();
}

module.exports = getNotificationRecipient;